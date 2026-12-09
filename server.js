'use strict';
const http=require('http'),fs=require('fs'),path=require('path');
const {createRoomService}=require('./backend/rooms');
const assets={'/':['index.html','text/html'], '/css/styles.css':['css/styles.css','text/css'], '/shared/rules.js':['shared/rules.js','text/javascript'], '/shared/ai.js':['shared/ai.js','text/javascript'], '/js/api.js':['js/api.js','text/javascript'], '/js/tutorial.js':['js/tutorial.js','text/javascript'], '/js/app.js':['js/app.js','text/javascript']};
function createServer(){const rooms=createRoomService();const server=http.createServer((req,res)=>{
res.setHeader('Cache-Control','no-store');res.setHeader('X-Content-Type-Options','nosniff');res.setHeader('Referrer-Policy','no-referrer');
function send(status,obj){res.writeHead(status,{'Content-Type':'application/json; charset=utf-8'});res.end(JSON.stringify(obj))}
const url=req.url.split('?')[0];
if(req.method==='GET'&&Object.prototype.hasOwnProperty.call(assets,url)){const [file,type]=assets[url];return fs.readFile(path.join(__dirname,file),(err,data)=>{if(err)return send(500,{error:'Error interno'});res.writeHead(200,{'Content-Type':type+'; charset=utf-8'});res.end(data)})}
if(url!=='/api'||req.method!=='POST')return send(404,{error:'No encontrado'});
let chunks=[],size=0,overflow=false;req.on('data',chunk=>{size+=chunk.length;if(size>4096){if(!overflow){overflow=true;send(413,{error:'Solicitud demasiado grande'})}return}chunks.push(chunk)});req.on('end',()=>{if(overflow)return;let a;try{a=JSON.parse(Buffer.concat(chunks).toString('utf8'))}catch(e){return send(400,{error:'JSON incorrecto'})}try{const result=rooms.handle(a);send(result.status,result.body)}catch(e){send(500,{error:'Error interno'})}});req.on('error',()=>{if(!res.headersSent)send(400,{error:'Solicitud interrumpida'})});
});const timer=setInterval(()=>rooms.expire(),60000);timer.unref();server.on('close',()=>clearInterval(timer));return server}
if(require.main===module){const port=Number(process.env.PORT||3000);createServer().listen(port,'0.0.0.0',()=>console.log('Gato Neon listo en http://localhost:'+port))}
module.exports={createServer};
