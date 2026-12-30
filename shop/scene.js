// A walkable model in metres. All textures except the seascape are generated locally.
function openStudio(canvas,onPick,failed) {
 const T=window.THREE;
 const context=canvas.getContext('webgl2',{antialias:true,alpha:false,powerPreference:'low-power'});
 if(!context||!T)throw Error('WebGL2 unavailable');
 const renderer=new T.WebGLRenderer({canvas,context,antialias:true});
 const scene=new T.Scene(), cam=new T.PerspectiveCamera(62,1,.035,90);
 cam.rotation.order='YXZ';
 scene.background=new T.Color(0x684433);
 scene.fog=new T.FogExp2(0xe2bd85,.018);
 const reduce=matchMedia('(prefers-reduced-motion:reduce)').matches;
 const {PI,cos,sin}=Math, clip=(v,a,b)=>Math.min(b,Math.max(a,v));
 let seed=928;const ran=()=>(seed=(seed*16807)%2147483647)/2147483647;
 let ready=false,drawNext=false,move=null,last=0,keys={},doorAngle=0;
 const faces=[], cube=new T.BoxGeometry(),mats=new Map();
 function tex(w,h,fn){
  const c=document.createElement('canvas');c.width=w;c.height=h;fn(c.getContext('2d'),w,h);
  const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.anisotropy=4;return t;
 }
 const cloth=tex(1024,1024,(c,w,h)=>{
  c.fillStyle='#243740';c.fillRect(0,0,w,h);
  for(let j=5;j<68;j+=8){c.lineWidth=j===29?7:2;c.strokeStyle=j<16?'#bd7336':'#c79c62';c.strokeRect(j,j,w-j*2,h-j*2)}
  c.translate(512,512);
  for(let z=0;z<8;z++){
   c.rotate(PI/4);c.fillStyle='#674334';c.strokeStyle='#e7b578';c.lineWidth=2;c.beginPath();c.moveTo(0,-360);c.lineTo(30,-110);c.lineTo(0,0);c.lineTo(-30,-110);c.closePath();c.fill();c.stroke()
  }
  c.beginPath();c.arc(0,0,186,0,2*PI);c.lineWidth=6;c.stroke();
  for(let i=0;i<45000;i++){c.fillStyle=ran()>.5?'#0002':'#fff1';c.fillRect(ran()*w-512,ran()*h-512,2,2)}
 });
 const floor=tex(1024,1024,(c,w,h)=>{
  let step=64;
  for(let i=0;i<16;i++){
   const X=i*step;
   for(let y=i%2?-250:0;y<h;y+=512){
    const q=c.createLinearGradient(X,y,X+64,y+490);
    const hue=Math.floor(21+ran()*9);
    q.addColorStop(0,'hsl('+hue+',46%,'+(22+ran()*13)+'%)');
    q.addColorStop(1,'hsl('+hue+',54%,'+(27+ran()*12)+'%)');
    c.fillStyle=q;c.fillRect(X,y,64,512);
    c.strokeStyle='#351d14';c.lineWidth=2;c.strokeRect(X,y,64,512);
    for(let j=0;j<94;j++){c.strokeStyle=ran()>.5?'#47261a42':'#ffc26429';c.lineWidth=ran()*1.4;const x=X+ran()*61;c.beginPath();c.moveTo(x,y);c.quadraticCurveTo(x-5,y+180,x+1,y+ran()*506);c.stroke()}
   }
  }
 });
 floor.wrapS=floor.wrapT=T.RepeatWrapping;floor.repeat.set(3,3.8);
 const glow=tex(160,160,c=>{let g=c.createRadialGradient(80,80,2,80,80,79);g.addColorStop(0,'#fffcd9');g.addColorStop(.19,'#ffd58188');g.addColorStop(.5,'#ffaa502d');g.addColorStop(1,'#ff9a3200');c.fillStyle=g;c.fillRect(0,0,160,160)});
 const dark=0x3d241b,oak=0x87492c,trim=0xb58349,teal=0x183239,gold=0xe2b66b,shadow=0x271915;
 const lit=(t)=>new T.MeshBasicMaterial(typeof t==='number'?{color:t}:{map:t});
 const mat=(t)=>{if(typeof t!=='number')return t;if(!mats.has(t))mats.set(t,new T.MeshLambertMaterial({color:t}));return mats.get(t)};
 const group=(x,y,z,a=0,parent=scene)=>{let g=new T.Group();parent.add(g);g.position.set(x,y,z);g.rotation.y=a;return g};
 const obj=(g,geo,material,x,y,z)=>{let b=new T.Mesh(geo,mat(material));g.add(b);b.position.set(x,y,z);return b};
 const box=(g,x,y,z,w,h,d,t)=>{let b=obj(g,cube,t,x,y,z);b.scale.set(w,h,d);return b};
 const panel=(g,x,y,z,w,h,t)=>obj(g,new T.PlaneGeometry(w,h),t,x,y,z);
 const cyl=(g,x,y,z,r,R,h,t)=>obj(g,new T.CylinderGeometry(r,R,h,32),t,x,y,z);
 function label(g,str,w,x,y,z,bg='#143239',ink='#ffe2a3'){
  let h=w*.29;
  let t=tex(512,148,c=>{c.fillStyle=bg;c.fillRect(0,0,512,148);c.strokeStyle='#d1a25c';c.lineWidth=3;c.strokeRect(8,8,496,132);c.font='bold '+Math.min(82,410/str.length)+'px "Songti SC",serif';c.fillStyle=ink;c.textAlign='center';c.textBaseline='middle';c.fillText(str,256,77)});
  return panel(g,x,y,z,w,h,lit(t));
 }
 function light(x,y,z,strength,span){
  const b=new T.PointLight(0xffc06d,strength,span,1.45);b.position.set(x,y,z);scene.add(b)
 }
 function lamp(x,y,z){
  const g=group(x,y,z);
  cyl(g,0,(4.42-y)/2,0,.012,.012,4.42-y,shadow);
  cyl(g,0,.24,0,.085,.31,.2,trim);
  cyl(g,0,-.02,0,.2,.18,.35,lit(0xffe5ab));
  cyl(g,0,-.21,0,.23,.13,.085,trim);
  let a=new T.Sprite(new T.SpriteMaterial({map:glow,transparent:true,opacity:.62,depthWrite:false}));
  g.add(a);a.position.z=.22;a.scale.set(1.7,1.7,1);
 }
 scene.add(new T.HemisphereLight(0xffe8d0,0xb29380,1.22));
 const sun=new T.DirectionalLight(0xffe1ba,1.64);sun.position.set(4,6,-8);scene.add(sun);
 for(let z of [3.4,-.15,-3.84]){lamp(0,3.35,z);light(0,2.66,z,5.8,7)}
 const sea=new T.TextureLoader().load('horizon.webp',invalidate);
 sea.colorSpace=T.SRGBColorSpace;
 const seaMat=lit(sea);
 box(scene,0,-.05,0,10,.1,13,new T.MeshLambertMaterial({map:floor}));
 let rug=panel(scene,0,.008,.8,2.04,6.6,new T.MeshLambertMaterial({map:cloth}));rug.rotation.x=-PI/2;
 box(scene,0,4.5,0,10,.12,13,dark);
 for(let n=-6;n<=6;n+=2)box(scene,0,4.28,n,10,.36,.2,oak);
 for(let x=-4;x<=4;x+=2)box(scene,x,4.29,0,.17,.18,13,trim);
 box(scene,0,2.1,-6.4,10,5,.13,teal);
 panel(scene,0,2.32,-6.29,6.15,3.46,seaMat);
 for(let n=-3;n<=3;n++)box(scene,n,.58+1.74,-6.2,.055,3.54,.12,dark);
 for(let y of [.62,1.18,3.62,4.02])box(scene,0,y,-6.19,6.1,.08,.14,dark);
 box(scene,0,.6,-6.02,6.24,.1,.61,oak);
 for(let t of [-1,1]){
  box(scene,3.7*t,2.18,6,4.9,4.5,.14,teal);
  box(scene,4.96*t,2.15,0,.13,4.6,12.9,teal);
  for(let z of [-5.9,-3.48,-1.07,1.34,3.75,5.95])box(scene,4.49*t,2.2,z,.42,4.4,.17,oak);
  box(scene,t*1.26,1.6,6.02,.16,3.25,.28,trim);
 }
 box(scene,0,3.84,6,3,1.36,.21,dark);
 let doors=[];
 for(let t of [-1,1]){
  let g=group(t*1.2,0,6.01);doors.push(g);
  box(g,-t*.6,1.57,0,1.2,3.14,.13,oak);
  for(let f of [-1,1]){
   for(let y of [.715,2.2]){
    box(g,-t*.6,y,f*.08,.91,1.13,.055,dark);
    box(g,-t*.6,y,f*.108,.82,1.03,.064,oak);
   }
   box(g,-t*1.1,1.37,f*.151,.076,.4,.12,gold)
  }
 }
 let books=[],lines=[];
 const palette=[0xb04832,0xb58440,0x38595b,0x263943,0x944a38,0x315556,0x493b39,0xc39059,0xb58d62,0x77402a,0x3d342a,0x916c44,0xd3ae7c];
 function cases(x,z,angle,w,rows,name,id){
  let g=group(x,0,z,angle),h=.42+rows*.402;g.userData.stop=id;
  const back=box(g,0,h/2,-.141,w,h,.06,dark);back.userData.stop=id;faces.push(back);
  for(let s of [-1,1]){
   box(g,s*w/2,h/2,0,.075,h,.4,oak);
   box(g,s*w/2,h/2,.218,.036,h,.03,trim)
  }
  box(g,0,.16,0,w,.32,.36,oak);
  for(let i=0;i<=rows;i++){
   let y=.34+i*.402;box(g,0,y,.02,w,.057,.401,oak);box(g,0,y+.016,.23,w,.009,.018,trim);
   if(i===rows)break;
   let u=-w/2+.051;
   while(u<w/2-.12){
    let bw=.042+ran()*.069,bh=.235+ran()*.097,x=u+bw/2;
    const z=.044+ran()*.029,p=palette[Math.floor(ran()*palette.length)];
    books.push([g,x,y+.029+bh/2,z,bw,bh,.226,p]);
    for(let k of [.24,.8])lines.push([g,x,y+.03+bh*k,z+.114,bw*.8,.007,.003,gold]);
    if(ran()>.48)lines.push([g,x,y+.031+bh*.68,z+.114,bw*.54,.034,.004,0xd9cdab]);
    u+=bw+.005+ran()*.004;
   }
  }
  box(g,0,h-.01,0,w+.12,.105,.51,dark);box(g,0,h+.045,0,w+.15,.031,.54,trim);
  if(name){
   let sign=label(g,name,Math.min(w-.1,1.39),0,h+.177,.21);sign.userData.stop=id;faces.push(sign);
   box(g,0,h+.16,.125,1.39,.391,.13,dark);
  }
 }
 for(let s of [-1,1]){
  for(let z of [-4.65,-2.2,.19,2.62,4.93])cases(s*4.64,z,-s*PI/2,2.13,8,'',s===-1?1:2);
  cases(s*3.98,-6.02,0,1.54,8,'',s===-1?1:2);
  cases(s*3.12,5.67,PI,2.94,7,'',s===-1?1:2);
  cases(s*2.355,-.01,0,2.22,4,s===-1?'法律书架':'经营书架',s===-1?1:2);
  cases(s*2.355,-.379,PI,2.22,4,s===-1?'法律 · 背面来信':'经营 · 背面来信',s===-1?4:5);
 }
 scene.updateMatrixWorld();
 function instances(arr){
  const mesh=new T.InstancedMesh(cube,new T.MeshLambertMaterial(),arr.length),tmp=new T.Object3D();
  arr.forEach(([g,x,y,z,w,h,d,co],i)=>{tmp.position.set(x,y,z);tmp.scale.set(w,h,d);tmp.updateMatrix();mesh.setMatrixAt(i,tmp.matrix.premultiply(g.matrixWorld));mesh.setColorAt(i,new T.Color(co))});scene.add(mesh)
 }
 instances(books);instances(lines);
 // Pleated velvet drops, with a hand-gathered header above the bay.
 function curtain(paint){
  const grid=new T.PlaneGeometry(1,1,86,38);
  const a=grid.getAttribute('position');
  for(let n=0;n<a.count;n++){
   let t=a.getX(n)+.5,v=.5-a.getY(n),p=paint(t,v);
   a.setXYZ(n,p[0],p[1],p[2])
  }
  grid.computeVertexNormals();
  scene.add(new T.Mesh(grid,new T.MeshLambertMaterial({color:0xaf2a20,side:T.DoubleSide})));
 }
 for(let side of [-1,1]){
  curtain((u,v)=>[side*(3.08-u*(.68+.23*cos(v*5.5))+.15*sin(v*PI)),4.29-v*3.82,-5.92+.085*sin(u*PI*12)+.05*sin(v*PI)]);
  curtain((u,v)=>[u*3.12*side,4.21-v*(.32+sin(u*PI*.99)*.64),-5.78+.09*sin(v*PI*4.85)+.04*sin(u*PI*2)]);
  box(scene,side*2.95,1.52,-5.80,.46,.063,.09,trim);
  cyl(scene,side*2.77,1.41,-5.8,.03,.061,.22,gold);
 }
 // Carved arc and a view over the bay on the side of the entrance.
 const arch=new T.Mesh(new T.TorusGeometry(3.285,.074,8,56,PI),mat(oak));arch.position.set(0,.72,-5.67);scene.add(arch);
 for(let n=1;n<12;n++){
  let angle=n*PI/12;
  const accent=box(scene,3.27*cos(angle),.72+3.27*sin(angle),-5.68,.07,.22,.19,trim);
  accent.rotation.z=angle-PI/2;
 }
 const entryVista=panel(scene,0,1.55,8.45,6.3,3.55,seaMat);entryVista.rotation.y=PI;
 box(scene,0,0,7.27,3.58,.066,2.6,oak);
 for(let s of [-1,1]){
  for(let dx=0;dx<6;dx++)box(scene,s*(.23+dx*.23),.48,7.71,.049,.96,.049,oak);
  box(scene,0,.947,7.71,3.5,.08,.13,trim);
 }
 // Contact shading, reflected shafts of light and the island carpet edging.
 const fuzz=tex(180,180,(c,w,h)=>{
  for(let i=0;i<32;i++){c.fillStyle='#2d160c0c';c.fillRect(i,i,w-i*2,h-i*2)}
 });
 function groundShadow(x,z,w,d){
  let plane=panel(scene,x,.013,z,w,d,new T.MeshBasicMaterial({map:fuzz,transparent:true,depthWrite:false}));
  plane.rotation.x=-PI/2;
 }
 groundShadow(0,-4.0,5.9,3.34);
 for(let x of [-2.39,2.39])groundShadow(x,.11,3.82,1.86);
 for(let x of [-4.45,4.45])groundShadow(x,0,2.8,15);
 const sunbeam=tex(512,512,(c)=>{
  const col=c.createLinearGradient(0,0,160,512);
  col.addColorStop(0,'#ffd58940');col.addColorStop(.48,'#ffba534f');col.addColorStop(1,'#ffc16200');
  c.fillStyle=col;c.transform(1,0,-.22,1,60,0);
  for(let i=0;i<6;i++)for(let j=0;j<3;j++)c.fillRect(i*85, j*171,79,160)
 });
 const rays=panel(scene,0,.024,-2.29,5.86,7.42,new T.MeshBasicMaterial({map:sunbeam,transparent:true,depthWrite:false}));
 rays.rotation.x=-PI/2;
 function pottedPlant(x,y,z,sc){
  const vase=group(x,y,z);
  vase.scale.setScalar(sc);
  cyl(vase,0,.12,0,.152,.113,.24,0x1b4754);
  cyl(vase,0,.26,0,.158,.158,.043,trim);
  for(let i=0;i<7;i++){
   let twig=group(0,.245,0,PI*i*.74,vase);
   twig.rotation.z=ran()*.7-.3;
   const h=.43+ran()*.48;
   cyl(twig,0,h/2,0,.005,.01,h,0x556e37);
   for(let sign of [-1,1]){
    const leaf=box(twig,.052*sign,h-.121,.003,.146,.039,.066,0x426037);
    leaf.rotation.z=sign*.61;
   }
   const petal=group(0,h,.021,i*.3,twig);
   petal.rotation.z=ran()*.65-.3;
   cyl(petal,0,.025,0,.063,.02,.106,i%2?0xdf5b3d:0xffbe7b)
  }
 }
 pottedPlant(-1.64,.68,-5.84,1.01);
 pottedPlant(1.76,.68,-5.84,1.32);
 pottedPlant(-3.25,2.07,-.13,.77);
 pottedPlant(3.25,2.07,-.13,.77);
 // Leather-bound volumes with title plates face outward on the two sides.
 function volume(x,z,yaw,name,shade){
  let g=group(x,.808,z,yaw);
  box(g,0,.166,0,.244,.325,.071,shade);
  label(g,name,.218,0,.234,.039,'#ecddb6','#573725');
  box(g,0,.065,.039,.189,.009,.006,trim);
  box(g,-.101,.163,.039,.008,.311,.006,trim);
 }
 volume(-2.54,.222,0,'约定中的那一行',0x8e2e24);
 volume(2.54,.222,0,'店主的账本',0x173c3c);
 volume(-2.48,-.595,PI,'房东的信',0x994532);
 volume(2.48,-.595,PI,'读者便笺',0x244658);


 const table=group(0,0,-4.17);
 let top=box(table,0,.785,0,2.8,.13,1.23,oak);top.userData.stop=3;faces.push(top);
 for(let x of [-1.26,1.26])for(let z of [-.45,.45])box(table,x,.38,z,.12,.77,.12,dark);
 for(let s of [-1,1]){
  for(let y of [0,1,2])box(table,s*.91,.885+y*.067,0,.464,.057,.54,[0x532224,0xe1bb8a,0x305258][y]);
  const chair=group(s*1.72,0,-4.17,s*PI/2);
  box(chair,0,.46,0,.58,.075,.58,oak);box(chair,0,.765,.31,.58,.65,.07,oak);
  for(let x of [-.23,.23])for(let z of [-.23,.23])box(chair,x,.217,z,.063,.44,.063,dark)
 }
 const placard=label(table,'公共讨论桌',.95,0,1.03,.41);placard.userData.stop=3;faces.push(placard);
 let view={x:0,z:7.27,yaw:0,pitch:-.028};
 // Batch the static furniture but keep the original geometry for selecting a shelf.
 scene.updateMatrixWorld();
 let pieces=[];
 scene.traverse(node=>{
  if(node.isMesh&&!node.isInstancedMesh&&node.geometry===cube&&node.material.isMeshLambertMaterial&&!node.material.map&&!doors.includes(node.parent))pieces.push(node)
 });
 const furniture=new T.InstancedMesh(cube,new T.MeshLambertMaterial(),pieces.length);
 pieces.forEach((b,i)=>{furniture.setMatrixAt(i,b.matrixWorld);furniture.setColorAt(i,b.material.color);b.visible=false});
 scene.add(furniture);
 let previousShelf=1;
 const points=[[0,4.76,0,-.02],[-2.20,2.99,.057,-.011],[2.20,2.99,-.057,-.011],[0,-2.22,0,-.14],[-2.23,-3.1,PI,-.012]];
 const barriers=[[-3.8,-.94,-.89,.51],[.94,3.8,-.89,.51],[-2.12,2.12,-5.03,-3.24]];
 const legal=(x,z)=>Math.abs(x)<4.09&&z<5.19&&z>-5.57&&!barriers.some(([a,b,c,d])=>x>a&&x<b&&z>c&&z<d);
 const wrap=(angle)=>Math.atan2(sin(angle),cos(angle));
 function resize(){
  let w=canvas.clientWidth,h=canvas.clientHeight;if(!w||!h)return;
  renderer.setPixelRatio(Math.min(devicePixelRatio,1.6,Math.sqrt(2300000/(w*h))));renderer.setSize(w,h,false);
  cam.aspect=w/h;cam.fov=w/h<.78?85:64;cam.updateProjectionMatrix();invalidate()
 }
 function invalidate(){if(ready&&!drawNext){drawNext=true;requestAnimationFrame(frame)}}
 function frame(now){
  drawNext=false;if(!ready)return;
  const dt=Math.min((now-last)/1000,.05);last=now;
  if(move){
   const f=move[0],t=clip((now-f.start)/f.ms,0,1),u=t*t*(3-2*t);
   for(let k of ['x','z','yaw','pitch'])view[k]=f.from[k]+(f.to[k]-f.from[k])*u;
   if(f.open){doorAngle=1.55*u;doors[0].rotation.y=doorAngle;doors[1].rotation.y=-doorAngle}
   if(t>=1){move.shift();if(!move.length)move=null;else move[0].start=now}
  }
  if(!move){
   let f=(keys.w||keys.ArrowUp?1:0)-(keys.s||keys.ArrowDown?1:0),s=(keys.d?1:0)-(keys.a?1:0);
   view.yaw+=((keys.ArrowLeft?1:0)-(keys.ArrowRight?1:0))*dt*1.53;
   let nx=view.x+(s*cos(view.yaw)-f*sin(view.yaw))*dt*2.15,nz=view.z+(-f*cos(view.yaw)-s*sin(view.yaw))*dt*2.15;
   if(legal(nx,view.z))view.x=nx;if(legal(view.x,nz))view.z=nz;
  }
  cam.position.set(view.x,1.57,view.z);cam.rotation.set(view.pitch,view.yaw,0);renderer.render(scene,cam);
  if(move||Object.keys(keys).length)invalidate();
 }
 function visit(id,init=false){
  keys={};if(id===1||id===2)previousShelf=id;points[4][0]=previousShelf===1?-2.23:2.23;const [x,z,a,p]=points[id];let queue=[];let prev={...view};
  function add(x,z,yaw,pitch,ms,open=false){
   let to={x,z,yaw:prev.yaw+wrap(yaw-prev.yaw),pitch};
   queue.push({from:prev,to,start:performance.now(),ms:reduce?1:ms,open});prev=to;
  }
  if(init||view.z>5.19){add(0,6.86,0,-.01,800,true);add(0,4.76,0,-.02,640)}
  // A manual walk can leave the camera behind the desk or beside a bookcase.
  if(prev.z< -3.21){
   let side=prev.x>0?2.76:-2.76;
   if(Math.abs(prev.x)<2.2)add(side,prev.z,prev.yaw,p,440);
   add(prev.x,-2.34,a,p,420)
  }
  if(Math.abs(prev.x)>3.8&&prev.z<.6&&prev.z>-.93)add(prev.x,z>0?1.4:-1.61,a,p,440);
  if(Math.abs(prev.x)<.95&&prev.z<=.52&&prev.z>=-.89)add(0,z>0?1.42:-1.56,a,p,395);
  // Return through the central aisle when crossing an island.
  if(prev.z>0&&z<0||prev.z<0&&z>0||prev.z<0&&prev.z>-1.58&&z<0&&Math.abs(x-prev.x)>1){
   const gate=prev.z>0?1.41:-1.57;
   if(Math.abs(prev.x)>.68)add(0,gate,a,p,410);
   add(0,z,a,p,660);
  }
  if(Math.abs(x-prev.x)>.02||Math.abs(z-prev.z)>.02||!queue.length)add(x,z,a,p,670);
  move=queue;invalidate()
 }
 function turn(d){if(view.z>5.19)return;move=null;view.yaw-=d*PI/4||PI;invalidate()}
 let down=null;
 canvas.onpointerdown=e=>{if(!ready||view.z>5.19)return;down={x:e.clientX,y:e.clientY,yaw:view.yaw,pitch:view.pitch};canvas.setPointerCapture(e.pointerId)};
 canvas.onpointermove=e=>{if(!down)return;let dx=e.clientX-down.x,dy=e.clientY-down.y;if(Math.abs(dx)+Math.abs(dy)>5){move=null;view.yaw=down.yaw+dx*.0054;view.pitch=clip(down.pitch+dy*.004,-1.1,1.05);invalidate()}};
 canvas.onpointercancel=()=>down=null;
 canvas.onpointerup=e=>{
  if(!down)return;let distance=Math.hypot(e.clientX-down.x,e.clientY-down.y);down=null;if(distance>6)return;
  const r=canvas.getBoundingClientRect(),caster=new T.Raycaster();
  caster.setFromCamera(new T.Vector2((e.clientX-r.left)/r.width*2-1,-(e.clientY-r.top)/r.height*2+1),cam);
  const hit=caster.intersectObjects(faces,false)[0];if(hit)onPick(hit.object.userData.stop);
 };
 addEventListener('keydown',e=>{if(!ready||!['a','s','w','d','ArrowUp','ArrowDown','ArrowRight','ArrowLeft'].includes(e.key)||e.altKey||e.metaKey||e.ctrlKey)return;e.preventDefault();if(view.z<=5.19)move=null;keys[e.key]=true;invalidate()});
 addEventListener('keyup',e=>delete keys[e.key]);addEventListener('blur',()=>keys={});addEventListener('resize',resize);
 canvas.addEventListener('webglcontextlost',e=>{e.preventDefault();ready=false;failed()});
 return {go(id,shelf){if(shelf===1||shelf===2)previousShelf=shelf;ready=true;resize();visit(id,doorAngle===0)},turn,stop(){keys={};move=null;ready=false}}
}
