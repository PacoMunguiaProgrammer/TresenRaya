'use strict';
const crypto=require('crypto');const {play}=require('../shared/rules');
function createRoomService(){const rooms=new Map();
function token(){return crypto.randomBytes(18).toString('hex')}
function state(r){return {code:r.code,board:r.board.slice(),turn:r.turn,winner:r.winner,ready:!!r.O,score:Object.assign({},r.score)}}
function reset(r){r.board=Array(9).fill('');r.turn='X';r.winner=''}

function handle(a){const send=(status,body)=>({status,body});if(!a||typeof a!=='object'||Array.isArray(a))return send(400,{error:'Solicitud incorrecta'});
let r=rooms.get(String(a.code||'').toUpperCase());let p;
if(a.action==='create'){if(rooms.size>=1000)return send(503,{error:'Servidor lleno'});let code;do{code=crypto.randomBytes(3).toString('hex').toUpperCase()}while(rooms.has(code));r={code,X:token(),O:null,score:{X:0,O:0,D:0},time:Date.now()};reset(r);rooms.set(code,r);return send(200,{state:state(r),player:'X',token:r.X})}
if(!r)return send(404,{error:'Sala inexistente o vencida'});
if(a.action==='join'){if(r.O)return send(409,{error:'Sala llena'});r.O=token();r.time=Date.now();return send(200,{state:state(r),player:'O',token:r.O})}
p=a.token===r.X?'X':r.O&&a.token===r.O?'O':null;if(!p)return send(403,{error:'Acceso no válido'});
r.time=Date.now();
if(a.action==='move'){if(!r.O||r.winner||r.turn!==p||!Number.isInteger(a.index)||a.index<0||a.index>8||r.board[a.index])return send(409,{error:'Jugada no válida'});play(r,a.index)}
else if(a.action==='reset'){if(!r.winner)return send(409,{error:'Termina la partida primero'});reset(r)}
else if(a.action!=='state')return send(400,{error:'Acción desconocida'});
return send(200,{state:state(r)})
}
function expire(now=Date.now()){for(const [k,r] of rooms)if(now-r.time>3600000)rooms.delete(k)}
return {handle,expire};}
module.exports={createRoomService};