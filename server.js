const http=require('http'),fs=require('fs'),crypto=require('crypto'),path=require('path');
const rooms=new Map();
const lines=[[0,1,2],[3,4,5],[6,7,8],[0,3,6],[1,4,7],[2,5,8],[0,4,8],[2,4,6]];
function result(b){for(const l of lines)if(b[l[0]]&&l.every(i=>b[i]===b[l[0]]))return b[l[0]];return b.every(Boolean)?'D':''}
function token(){return crypto.randomBytes(18).toString('hex')}
function state(r){return {code:r.code,board:r.board,turn:r.turn,winner:r.winner,ready:!!r.O,score:r.score}}
function reset(r){r.board=Array(9).fill('');r.turn='X';r.winner=''}
const server=http.createServer((req,res)=>{
res.setHeader('Cache-Control','no-store');
const send=(status,obj)=>{res.writeHead(status,{'Content-Type':'application/json'});res.end(JSON.stringify(obj))};
if(req.url==='/'&&req.method==='GET'){res.writeHead(200,{'Content-Type':'text/html; charset=utf-8'});return res.end(fs.readFileSync(path.join(__dirname,'index.html')))}
if(req.url!='/api'||req.method!=='POST')return send(404,{error:'No encontrado'});
let body='';req.on('data',c=>{body+=c;if(body.length>4096)req.destroy()});req.on('end',()=>{try{
const a=JSON.parse(body);let r=rooms.get(String(a.code||'').toUpperCase());let p;
if(a.action==='create'){if(rooms.size>=1000)return send(503,{error:'Servidor lleno'});let code;do{code=crypto.randomBytes(3).toString('hex').toUpperCase()}while(rooms.has(code));r={code,X:token(),O:null,score:{X:0,O:0,D:0},time:Date.now()};reset(r);rooms.set(code,r);return send(200,{state:state(r),player:'X',token:r.X})}
if(!r)return send(404,{error:'Sala inexistente o vencida'});
if(a.action==='join'){if(r.O)return send(409,{error:'Sala llena'});r.O=token();r.time=Date.now();return send(200,{state:state(r),player:'O',token:r.O})}
p=a.token===r.X?'X':r.O&&a.token===r.O?'O':null;if(!p)return send(403,{error:'Acceso no válido'});
r.time=Date.now();
if(a.action==='move'){if(!r.O||r.winner||r.turn!==p||!Number.isInteger(a.index)||a.index<0||a.index>8||r.board[a.index])return send(409,{error:'Jugada no válida'});r.board[a.index]=p;r.winner=result(r.board);if(r.winner)r.score[r.winner]++;else r.turn=p==='X'?'O':'X'}
else if(a.action==='reset'){if(!r.winner)return send(409,{error:'Termina la partida primero'});reset(r)}
else if(a.action!=='state')return send(400,{error:'Acción desconocida'});
send(200,{state:state(r)})
}catch(e){send(400,{error:'Solicitud incorrecta'})}})});
setInterval(()=>{for(const [k,r] of rooms)if(Date.now()-r.time>3600000)rooms.delete(k)},60000).unref();
server.listen(process.env.PORT||3000,'0.0.0.0',()=>console.log('Gato Neon listo en http://localhost:'+(process.env.PORT||3000)));

