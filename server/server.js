const WebSocket=require('ws'),http=require('http');
const server=http.createServer((req,res)=>{res.writeHead(200,{'content-type':'text/plain'});res.end('PROJECT STRIKE multiplayer relay online');});
const wss=new WebSocket.Server({server});const rooms=new Map();
wss.on('connection',ws=>{ws.room='';ws.pid='';ws.on('message',raw=>{let d;try{d=JSON.parse(raw)}catch{return}
if(d.type==='join'){ws.room=String(d.room||'default').slice(0,40);ws.pid=String(d.id||'').slice(0,40);if(!rooms.has(ws.room))rooms.set(ws.room,new Set());rooms.get(ws.room).add(ws);broadcast(ws,{type:'joined',id:ws.pid});return}
if(d.type==='state'&&ws.room){broadcast(ws,{type:'state',id:ws.pid,x:Number(d.x)||0,z:Number(d.z)||0,yaw:Number(d.yaw)||0})}
});ws.on('close',()=>{if(ws.room&&rooms.has(ws.room)){rooms.get(ws.room).delete(ws);if(!rooms.get(ws.room).size)rooms.delete(ws.room)}})});
function broadcast(sender,msg){for(const c of rooms.get(sender.room)||[])if(c!==sender&&c.readyState===WebSocket.OPEN)c.send(JSON.stringify(msg))}
const port=process.env.PORT||8080;server.listen(port,'0.0.0.0',()=>console.log('STRIKE relay listening on '+port));
