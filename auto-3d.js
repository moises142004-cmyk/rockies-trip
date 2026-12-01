/* Auto · visor (three.js r128).
   Modo foto (por defecto): las fotos reales de cada carro (Wikimedia Commons) proyectadas sobre una superficie curva,
   para arrastrar y acercar como en Street View. Modo 3D: carrocería genérica (sin replicar el diseño de ningún
   fabricante) a las medidas reales del modelo, para comparar tamaños, en un parqueo de Toronto de noche. */
(function(){
const T = window.THREE;
const lin = h => new T.Color(h).convertSRGBToLinear();
const rnd = (a,b) => a + Math.random()*(b-a);

/* Perfiles base (vista lateral, metros). x=0 atrás, x=L adelante. */
const PROFILES = {
  sedan:{L:4.7,W:1.8,H:1.46,b:0.24,R:0.33,Ra:0.42,xr:0.98,xf:3.72,hood:1.45,
    lower:[[4.7,0.46],[4.69,0.6],[4.62,0.73],[4.3,0.8],[3.3,0.94],[1.05,0.97],[0.35,0.96],[0.08,0.92],[0,0.7],[0.02,0.4]],
    glass:[[0.98,0.96],[3.32,0.93],[2.62,1.39],[2.0,1.43],[1.55,1.41]], roof:[[1.5,1.38],[2.72,1.36],[2.64,1.44],[2.0,1.47],[1.58,1.46]],
    head:[4.62,0.68],tail:[0.03,0.86],rails:false},
  cuv:{L:4.45,W:1.82,H:1.6,b:0.28,R:0.35,Ra:0.44,xr:0.88,xf:3.5,hood:1.2,
    lower:[[4.45,0.52],[4.44,0.7],[4.38,0.86],[4.0,0.93],[3.35,1.03],[0.45,1.08],[0.08,1.06],[0,0.95],[0,0.6],[0.04,0.42]],
    glass:[[0.2,1.07],[3.37,1.03],[2.7,1.53],[1.4,1.57],[0.45,1.54]], roof:[[0.4,1.5],[2.78,1.48],[2.7,1.58],[1.4,1.61],[0.48,1.59]],
    head:[4.38,0.8],tail:[0.02,0.97],rails:true},
  suv:{L:4.62,W:1.86,H:1.71,b:0.31,R:0.37,Ra:0.47,xr:0.9,xf:3.6,hood:1.1,
    lower:[[4.62,0.58],[4.61,0.78],[4.55,0.96],[4.15,1.03],[3.55,1.12],[0.3,1.16],[0.04,1.15],[0,1.0],[0,0.62],[0.04,0.45]],
    glass:[[0.1,1.15],[3.57,1.12],[2.86,1.64],[1.4,1.68],[0.2,1.67]], roof:[[0.14,1.62],[2.95,1.6],[2.86,1.69],[1.4,1.72],[0.2,1.71]],
    head:[4.55,0.86],tail:[0.02,1.02],rails:true}
};

function makeRenderer(el){
  const r = new T.WebGLRenderer({antialias:true, alpha:false, powerPreference:'high-performance'});
  r.setPixelRatio(Math.min(window.devicePixelRatio||1, 2));
  r.outputEncoding = T.sRGBEncoding; r.toneMapping = T.ACESFilmicToneMapping; r.toneMappingExposure = 1.05;
  r.shadowMap.enabled = true; r.shadowMap.type = T.PCFSoftShadowMap;
  el.prepend(r.domElement); return r;
}

/* ---------- entorno: noche de invierno en un parqueo, con la ciudad al fondo ---------- */
function canvasTex(w,h,draw){ const c=document.createElement('canvas'); c.width=w; c.height=h; draw(c.getContext('2d'),w,h); const t=new T.CanvasTexture(c); t.encoding=T.sRGBEncoding; t.anisotropy=4; return t; }

function buildWorld(scene){
  scene.fog = new T.FogExp2(lin('#1a2436'), 0.0048);
  // cielo con degradé (hora azul con brillo ámbar en el horizonte)
  const sky = new T.Mesh(new T.SphereGeometry(400,32,16), new T.ShaderMaterial({side:T.BackSide, depthWrite:false, fog:false,
    uniforms:{top:{value:lin('#060a12')},mid:{value:lin('#16233a')},hor:{value:lin('#5a4a3c')}},
    vertexShader:'varying vec3 vP;void main(){vP=normalize(position);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
    fragmentShader:'uniform vec3 top;uniform vec3 mid;uniform vec3 hor;varying vec3 vP;void main(){float h=vP.y;vec3 c=mix(hor,mid,smoothstep(-0.02,0.18,h));c=mix(c,top,smoothstep(0.18,0.75,h));gl_FragColor=vec4(c,1.);}'}));
  scene.add(sky);
  // nieve en el suelo
  const snowTex = canvasTex(256,256,(g,w,h)=>{g.fillStyle='#dfe6ef';g.fillRect(0,0,w,h);for(let i=0;i<2600;i++){const v=200+Math.random()*55|0;g.fillStyle=`rgba(${v},${v+4},${v+12},.55)`;g.fillRect(Math.random()*w,Math.random()*h,1.5,1.5);}});
  snowTex.wrapS = snowTex.wrapT = T.RepeatWrapping; snowTex.repeat.set(60,60);
  const ground = new T.Mesh(new T.PlaneGeometry(900,900), new T.MeshStandardMaterial({map:snowTex, roughness:0.95, color:0xffffff}));
  ground.rotation.x = -Math.PI/2; ground.receiveShadow = true; scene.add(ground);
  // parqueo despejado con líneas pintadas
  const lot = canvasTex(512,512,(g,w,h)=>{g.fillStyle='#2b2f36';g.fillRect(0,0,w,h);for(let i=0;i<9000;i++){g.fillStyle=`rgba(255,255,255,${Math.random()*0.05})`;g.fillRect(Math.random()*w,Math.random()*h,2,2);}
    g.strokeStyle='rgba(235,235,225,.75)';g.lineWidth=5;for(let i=0;i<=8;i++){const x=i*w/8;g.beginPath();g.moveTo(x,0);g.lineTo(x,h*0.36);g.moveTo(x,h);g.lineTo(x,h*0.64);g.stroke();}
    const grd=g.createRadialGradient(w/2,h/2,w*0.3,w/2,h/2,w*0.5);grd.addColorStop(0,'rgba(223,230,239,0)');grd.addColorStop(1,'rgba(223,230,239,1)');g.fillStyle=grd;g.fillRect(0,0,w,h);});
  const lotM = new T.Mesh(new T.PlaneGeometry(34,34), new T.MeshStandardMaterial({map:lot, roughness:0.6, metalness:0.05, transparent:true}));
  lotM.rotation.x = -Math.PI/2; lotM.position.y = 0.01; lotM.receiveShadow = true; scene.add(lotM);
  // bancos de nieve
  const bankM = new T.MeshStandardMaterial({color:lin('#e9eef5'), roughness:1});
  for(let i=0;i<14;i++){const a=i/14*Math.PI*2+rnd(-.1,.1),r=rnd(17,20);const s=new T.Mesh(new T.SphereGeometry(1,12,8),bankM);s.scale.set(rnd(2.2,4),rnd(.5,.9),rnd(1.2,2));s.position.set(Math.cos(a)*r,0,Math.sin(a)*r);s.rotation.y=-a;s.receiveShadow=true;scene.add(s);}
  // pinos con nieve
  const pineM = new T.MeshStandardMaterial({color:lin('#183026'), roughness:0.9}), capM = new T.MeshStandardMaterial({color:lin('#f1f4f8'), roughness:1}), trunkM=new T.MeshStandardMaterial({color:lin('#3b2a20')});
  const coneG = new T.ConeGeometry(1,1,9);
  for(let i=0;i<70;i++){const a=rnd(0,Math.PI*2),r=rnd(22,75),h=rnd(4,9);const g=new T.Group();
    const tr=new T.Mesh(new T.CylinderGeometry(.18,.24,1.2,6),trunkM);tr.position.y=.6;g.add(tr);
    for(let k=0;k<3;k++){const s=1-k*0.27;const c=new T.Mesh(coneG,pineM);c.scale.set(h*0.32*s,h*0.42,h*0.32*s);c.position.y=1+k*h*0.24+h*0.2;c.castShadow=true;g.add(c);
      const cap=new T.Mesh(coneG,capM);cap.scale.set(h*0.2*s,h*0.16,h*0.2*s);cap.position.y=c.position.y+h*0.14;g.add(cap);}
    g.position.set(Math.cos(a)*r,0,Math.sin(a)*r);scene.add(g);}
  // ciudad al fondo: edificios con ventanas encendidas y una torre de observación
  const winTex = canvasTex(64,128,(g,w,h)=>{g.fillStyle='#0b1220';g.fillRect(0,0,w,h);for(let y=4;y<h;y+=8)for(let x=4;x<w;x+=8){if(Math.random()<0.42){g.fillStyle=Math.random()<0.8?'#f5c27a':'#9fd6ff';g.globalAlpha=rnd(.45,1);g.fillRect(x,y,4,4);g.globalAlpha=1;}}});
  winTex.wrapS = winTex.wrapT = T.RepeatWrapping;
  for(let i=0;i<110;i++){const a=rnd(-0.9,1.25)*Math.PI,r=rnd(150,210),h=rnd(14,72),w=rnd(8,18);const t=winTex.clone();t.needsUpdate=true;t.repeat.set(w/8,h/12);
    const m=new T.MeshStandardMaterial({color:lin('#141c2a'),emissive:0xffffff,emissiveMap:t,emissiveIntensity:0.9,roughness:0.8});
    const b=new T.Mesh(new T.BoxGeometry(w,h,w),m);b.position.set(Math.cos(a)*r,h/2,Math.sin(a)*r);b.lookAt(0,h/2,0);scene.add(b);}
  const tw=new T.Group();const twM=new T.MeshStandardMaterial({color:lin('#2a3140'),roughness:.6});
  const shaft=new T.Mesh(new T.CylinderGeometry(2.2,5,150,12),twM);shaft.position.y=75;tw.add(shaft);
  const pod=new T.Mesh(new T.CylinderGeometry(9,9,7,24),new T.MeshStandardMaterial({color:lin('#202736'),emissive:lin('#f5a623'),emissiveIntensity:0.35}));pod.position.y=118;tw.add(pod);
  const ant=new T.Mesh(new T.CylinderGeometry(.6,1.2,60,8),twM);ant.position.y=180;tw.add(ant);
  const tip=new T.Mesh(new T.SphereGeometry(1.4,8,8),new T.MeshBasicMaterial({color:0xff4444}));tip.position.y=211;tw.add(tip);
  tw.position.set(-120,0,-150);scene.add(tw);
  // postes de luz del parqueo
  const poleM=new T.MeshStandardMaterial({color:lin('#30343b'),metalness:.6,roughness:.4}), bulbM=new T.MeshBasicMaterial({color:lin('#ffe2b0')});
  [[-9,-8],[9,-8],[-9,8],[9,8]].forEach(([x,z],i)=>{const p=new T.Mesh(new T.CylinderGeometry(.09,.12,6.5,8),poleM);p.position.set(x,3.25,z);p.castShadow=true;scene.add(p);
    const arm=new T.Mesh(new T.BoxGeometry(1.4,.1,.12),poleM);arm.position.set(x+(x<0?.6:-.6),6.45,z);scene.add(arm);
    const bulb=new T.Mesh(new T.BoxGeometry(.6,.08,.3),bulbM);bulb.position.set(x+(x<0?1.1:-1.1),6.38,z);scene.add(bulb);
    if(i<2){const L=new T.PointLight(lin('#ffcf8a'),1.15,26,1.6);L.position.set(x+(x<0?1.1:-1.1),6.1,z);scene.add(L);}});
  // luces
  scene.add(new T.HemisphereLight(lin('#9fb3d6'), lin('#e6edf6'), 0.62));
  const moon=new T.DirectionalLight(lin('#cfdcff'),0.85);moon.position.set(-8,14,6);moon.castShadow=true;moon.shadow.mapSize.set(2048,2048);
  Object.assign(moon.shadow.camera,{left:-8,right:8,top:8,bottom:-8,near:1,far:40});moon.shadow.bias=-0.0004;scene.add(moon);
  const rim=new T.DirectionalLight(lin('#f5a623'),0.35);rim.position.set(10,4,-8);scene.add(rim);
  // nieve cayendo
  const N=2200, pos=new Float32Array(N*3); for(let i=0;i<N;i++){pos[i*3]=rnd(-30,30);pos[i*3+1]=rnd(0,22);pos[i*3+2]=rnd(-30,30);}
  const sg=new T.BufferGeometry(); sg.setAttribute('position',new T.BufferAttribute(pos,3));
  const flake=canvasTex(32,32,(g)=>{const r=g.createRadialGradient(16,16,0,16,16,16);r.addColorStop(0,'rgba(255,255,255,1)');r.addColorStop(1,'rgba(255,255,255,0)');g.fillStyle=r;g.fillRect(0,0,32,32);});
  const snow=new T.Points(sg,new T.PointsMaterial({size:0.12,map:flake,transparent:true,depthWrite:false,opacity:0.9}));scene.add(snow);
  return {snow, step(dt){const p=sg.attributes.position.array;for(let i=0;i<N;i++){p[i*3+1]-=dt*(0.9+(i%7)*0.12);p[i*3]+=Math.sin((p[i*3+1]+i)*0.7)*dt*0.15;if(p[i*3+1]<0)p[i*3+1]=22;}sg.attributes.position.needsUpdate=true;}};
}

/* ---------- carrocería genérica escalada a las medidas reales ---------- */
function shapeOf(pts){const s=new T.Shape();s.moveTo(pts[0][0],pts[0][1]);for(let i=1;i<pts.length;i++)s.lineTo(pts[i][0],pts[i][1]);s.closePath();return s;}
function ext(shape,depth,bevel){const g=new T.ExtrudeGeometry(shape,{depth,bevelEnabled:true,bevelThickness:bevel,bevelSize:bevel*0.8,bevelSegments:5,curveSegments:32});g.translate(0,0,-depth/2);return g;}

function buildCar(model, paintHex, envTex){
  const p = PROFILES[model.body], g = new T.Group();
  const paint = new T.MeshPhysicalMaterial({color:lin(paintHex),metalness:0.5,roughness:0.3,clearcoat:1,clearcoatRoughness:0.05,envMapIntensity:1.25});
  const glass = new T.MeshPhysicalMaterial({color:lin('#16202c'),metalness:0.6,roughness:0.04,clearcoat:1,envMapIntensity:1.6,transparent:true,opacity:0.9});
  const trim = new T.MeshStandardMaterial({color:lin('#121315'),roughness:0.55,metalness:0.2});
  const tire = new T.MeshStandardMaterial({color:lin('#141414'),roughness:0.92});
  const rimM = new T.MeshStandardMaterial({color:lin('#aeb3ba'),metalness:0.92,roughness:0.28});
  if(envTex){ paint.envMap=glass.envMap=rimM.envMap=envTex; }
  const add=(geo,mat,parent=g)=>{const o=new T.Mesh(geo,mat);o.castShadow=true;o.receiveShadow=true;parent.add(o);return o;};
  const s=new T.Shape();s.moveTo(0.12,p.b);s.lineTo(p.xr-p.Ra,p.b);s.absarc(p.xr,p.b,p.Ra,Math.PI,0,true);s.lineTo(p.xf-p.Ra,p.b);s.absarc(p.xf,p.b,p.Ra,Math.PI,0,true);s.lineTo(p.L-0.12,p.b);p.lower.forEach(([x,y])=>s.lineTo(x,y));s.closePath();
  const body=add(ext(s,p.W-0.14,0.07),paint); body.userData.shell=true;
  add(ext(shapeOf(p.glass),p.W*0.8,0.035),glass).userData.shell=true;
  add(ext(shapeOf(p.roof),p.W*0.84,0.035),paint).userData.shell=true;
  // moldura negra en la línea de cintura y bajo el carro
  const belt=add(new T.BoxGeometry(p.glass[1][0]-p.glass[0][0],0.035,p.W*0.83),trim);belt.position.set((p.glass[0][0]+p.glass[1][0])/2,p.glass[1][1]+0.01,0);belt.userData.shell=true;
  const sill=add(new T.BoxGeometry(p.xf-p.xr-p.Ra*2+0.1,0.09,p.W-0.02),trim);sill.position.set((p.xr+p.xf)/2,p.b+0.03,0);sill.userData.shell=true;
  for(const x of [p.xr,p.xf]) for(const z of [-1,1]){
    const zz=z*(p.W/2-0.11), w=new T.Group(); w.position.set(x,p.R,zz); g.add(w); w.userData.wheel=true;
    const t=add(new T.CylinderGeometry(p.R,p.R,0.25,40),tire,w);t.rotation.x=Math.PI/2;
    const side=add(new T.TorusGeometry(p.R*0.86,p.R*0.13,10,36),tire,w);side.position.z=z*0.12;
    const r=add(new T.CylinderGeometry(p.R*0.66,p.R*0.66,0.26,32),rimM,w);r.rotation.x=Math.PI/2;
    const disc=add(new T.CylinderGeometry(p.R*0.5,p.R*0.5,0.2,24),new T.MeshStandardMaterial({color:lin('#3a3c40'),metalness:.8,roughness:.5}),w);disc.rotation.x=Math.PI/2;
    for(let k=0;k<6;k++){const sp=add(new T.BoxGeometry(p.R*1.18,0.055,0.045),rimM,w);sp.position.z=z*0.135;sp.rotation.z=k*Math.PI/6*2;}
    const hub=add(new T.CylinderGeometry(p.R*0.14,p.R*0.14,0.28,16),trim,w);hub.rotation.x=Math.PI/2;
  }
  const hl=new T.MeshStandardMaterial({color:0xffffff,emissive:lin('#eaf3ff'),emissiveIntensity:1.6});
  const tl=new T.MeshStandardMaterial({color:lin('#4a0000'),emissive:lin('#ff1d12'),emissiveIntensity:1.3});
  for(const z of [-1,1]){
    const a=add(new T.BoxGeometry(0.08,0.06,0.5),hl);a.userData.shell=true;a.position.set(p.head[0]+0.09,p.head[1],z*(p.W/2-0.36));
    const drl=add(new T.BoxGeometry(0.06,0.018,0.42),hl);drl.userData.shell=true;drl.position.set(p.head[0]+0.07,p.head[1]-0.07,z*(p.W/2-0.4));
    const b=add(new T.BoxGeometry(0.06,0.07,0.46),tl);b.userData.shell=true;b.position.set(p.tail[0]-0.08,p.tail[1],z*(p.W/2-0.33));
    const mi=add(new T.BoxGeometry(0.2,0.12,0.16),paint);mi.position.set(p.glass[1][0]-0.2,p.glass[1][1]+0.09,z*(p.W/2+0.03));
    const mg=add(new T.BoxGeometry(0.02,0.09,0.12),glass);mg.position.set(p.glass[1][0]-0.31,p.glass[1][1]+0.09,z*(p.W/2+0.05));
    if(p.rails){const rl=add(new T.BoxGeometry(p.roof[1][0]-p.roof[0][0],0.045,0.05),trim);rl.position.set((p.roof[0][0]+p.roof[1][0])/2,p.roof[3][1]+0.05,z*p.W*0.34);rl.userData.shell=true;}
  }
  const gr=add(new T.BoxGeometry(0.06,0.2,0.9),trim);gr.position.set(p.head[0]+0.08,p.head[1]-0.2,0);gr.userData.shell=true;
  const lip=add(new T.BoxGeometry(0.08,0.08,p.W-0.3),trim);lip.position.set(p.L-0.02,p.b+0.14,0);lip.userData.shell=true;
  const rlip=add(new T.BoxGeometry(0.08,0.08,p.W-0.3),trim);rlip.position.set(0.04,p.b+0.14,0);rlip.userData.shell=true;
  g.position.x = -p.L/2;
  const [L,W,H] = model.dims;
  const outer = new T.Group(); outer.add(g); outer.scale.set(L/p.L, H/p.H, W/p.W);
  outer.userData = {paint};
  return outer;
}

/* ---------- controlador ---------- */
function Showroom(el){
  if(!T) throw new Error('three.js no cargó');
  const renderer=makeRenderer(el), scene=new T.Scene(), cam=new T.PerspectiveCamera(30,1,0.05,900);
  const world=buildWorld(scene);
  let envTex=null;
  try{ // reflejos solo para pintura y vidrio: cielo azul de noche, nieve gris abajo y dos faroles cálidos
    const es=new T.Scene();
    es.add(new T.Mesh(new T.SphereGeometry(50,24,12),new T.MeshBasicMaterial({color:lin('#18243a'),side:T.BackSide})));
    es.add(new T.Mesh(new T.SphereGeometry(49,24,12,0,Math.PI*2,Math.PI*0.55,Math.PI*0.45),new T.MeshBasicMaterial({color:lin('#6d7888'),side:T.BackSide})));
    const band=new T.Mesh(new T.CylinderGeometry(48,48,6,32,1,true),new T.MeshBasicMaterial({color:lin('#3a4458'),side:T.BackSide}));band.position.y=1;es.add(band);
    [[18,14,-12],[-16,12,14]].forEach(([x,y,z])=>{const l=new T.Mesh(new T.BoxGeometry(6,1.2,3),new T.MeshBasicMaterial({color:lin('#ffd9a0')}));l.position.set(x,y,z);l.lookAt(0,0,0);es.add(l);});
    const pm=new T.PMREMGenerator(renderer); envTex=pm.fromScene(es,0.02).texture; pm.dispose();
  }catch(e){}
  let car=null, mode='photo';
  const st={yaw:-0.75, pitch:0.24, dist:10.8, auto:true};
  const cur={pos:new T.Vector3(8,3,8), tgt:new T.Vector3(0,0.62,0)};
  const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* visor de fotos tipo Street View: la foto va sobre un cilindro visto desde adentro */
  const pScene=new T.Scene(); pScene.background=lin('#0b1220');
  const pCam=new T.PerspectiveCamera(60,1,0.1,100);
  const loader=new T.TextureLoader(); let loadId=0, pMesh=null, pInfo=null; const pv={yaw:0,pitch:0,fov:60};
  function fitFov(){ if(!pInfo) return 60; const a=pCam.aspect;
    const fromW=2*Math.atan(Math.tan(pInfo.theta*0.98/2)/a), fromH=2*Math.atan(pInfo.h/2/pInfo.r)*0.98;
    return Math.min(fromW,fromH)*180/Math.PI; }
  function setPhoto(url,done){
    const id=++loadId;
    loader.load(url,tex=>{
      if(id!==loadId){ tex.dispose(); return; }
      tex.encoding=T.sRGBEncoding; tex.anisotropy=renderer.capabilities.getMaxAnisotropy(); tex.wrapS=T.RepeatWrapping; tex.repeat.x=-1; tex.offset.x=1;
      const a=tex.image.width/tex.image.height, theta=Math.min(1.75,1.05+0.3*a), r=10, h=r*theta/a;
      const m=new T.Mesh(new T.CylinderGeometry(r,r,h,96,1,true,Math.PI-theta/2,theta),new T.MeshBasicMaterial({map:tex,side:T.BackSide,toneMapped:false,transparent:true,opacity:0,depthWrite:false}));
      m.userData.to=1; if(pMesh) pMesh.userData.to=0;
      pScene.add(m); pMesh=m; pInfo={theta,h,r}; pv.yaw=0; pv.pitch=0; pv.fov=fitFov()*0.93;
      done&&done(true);
    },undefined,()=>{ if(id===loadId) done&&done(false); });
  }
  function photoLimits(){ const vf=pv.fov*Math.PI/180, hf=2*Math.atan(Math.tan(vf/2)*pCam.aspect);
    return {vf,hf,yawLim:Math.max(0,pInfo.theta/2-hf/2),pitchLim:Math.max(0,Math.atan(pInfo.h/2/pInfo.r)-vf/2)}; }

  function setCar(m,color){ if(car){scene.remove(car);car.traverse(x=>{if(x.geometry)x.geometry.dispose();});} car=buildCar(m,color||m.paint,envTex); scene.add(car); }
  function setPaint(color){ if(car) car.userData.paint.color.copy(lin(color)); }
  function setMode(m){ mode=m; el.classList.toggle('is3d',m==='3d'); size(); }

  // entrada: arrastrar, rueda, pellizco, doble toque
  let drag=null, pinch=0; const cv=renderer.domElement;
  cv.addEventListener('pointerdown',e=>{drag={x:e.clientX,y:e.clientY,yaw:st.yaw,pitch:st.pitch,py:pv.yaw,pp:pv.pitch};st.auto=false;cv.setPointerCapture(e.pointerId);});
  cv.addEventListener('pointermove',e=>{ if(!drag) return; const dx=(e.clientX-drag.x)/cv.clientWidth, dy=(e.clientY-drag.y)/cv.clientHeight;
    if(mode==='3d'){ st.yaw=drag.yaw-dx*4.2; st.pitch=Math.min(1.1,Math.max(0.03,drag.pitch+dy*2.2)); }
    else if(pInfo){ const L=photoLimits(); pv.yaw=drag.py-dx*L.hf; pv.pitch=drag.pp+dy*L.vf; } });
  const end=()=>{drag=null;}; cv.addEventListener('pointerup',end); cv.addEventListener('pointercancel',end);
  const zoom=f=>{ if(mode==='3d') st.dist=Math.min(18,Math.max(6,st.dist*f)); else pv.fov=Math.min(fitFov(),Math.max(18,pv.fov*f)); };
  cv.addEventListener('wheel',e=>{ e.preventDefault(); zoom(1+e.deltaY*0.001); st.auto=false; },{passive:false});
  cv.addEventListener('dblclick',()=>{ if(mode!=='3d') pv.fov = pv.fov>fitFov()*0.7 ? pv.fov*0.55 : fitFov()*0.93; });
  cv.addEventListener('touchmove',e=>{ if(e.touches.length===2){ const d=Math.hypot(e.touches[0].clientX-e.touches[1].clientX,e.touches[0].clientY-e.touches[1].clientY); if(pinch) zoom(pinch/d); pinch=d; e.preventDefault(); } },{passive:false});
  cv.addEventListener('touchend',()=>{pinch=0;});

  function size(){ const w=el.clientWidth,h=el.clientHeight; if(!w||!h) return; renderer.setSize(w,h,false);
    cam.aspect=pCam.aspect=w/h; cam.fov=cam.aspect<1?42:30; cam.updateProjectionMatrix();
    if(pInfo) pv.fov=Math.min(pv.fov,fitFov()); pCam.updateProjectionMatrix(); }
  const ro=new ResizeObserver(size); ro.observe(el); size();

  const clock=new T.Clock();
  function frame(){
    const dt=Math.min(clock.getDelta(),0.05);
    if(mode==='3d'){
      if(!reduce) world.step(dt);
      if(st.auto && !reduce) st.yaw+=dt*0.12;
      const d=st.dist*(cam.aspect<1?1.25:1);
      const pos=new T.Vector3(Math.cos(st.yaw)*Math.cos(st.pitch)*d, 0.55+Math.sin(st.pitch)*d, Math.sin(st.yaw)*Math.cos(st.pitch)*d);
      const k=1-Math.pow(0.02,dt); cur.pos.lerp(pos,k); cur.tgt.lerp(new T.Vector3(0,0.62,0),k);
      cam.position.copy(cur.pos); cam.lookAt(cur.tgt); world.snow.position.set(cam.position.x,0,cam.position.z);
      renderer.render(scene,cam);
    } else {
      for(const m of [...pScene.children]){ const o=m.material.opacity, t=m.userData.to; m.material.opacity=o+(t-o)*Math.min(1,dt*(reduce?60:7));
        if(t===0&&m.material.opacity<0.02){ pScene.remove(m); m.geometry.dispose(); m.material.map.dispose(); m.material.dispose(); } }
      if(pInfo){ const L=photoLimits(); pv.yaw=Math.max(-L.yawLim,Math.min(L.yawLim,pv.yaw)); pv.pitch=Math.max(-L.pitchLim,Math.min(L.pitchLim,pv.pitch)); }
      if(Math.abs(pCam.fov-pv.fov)>0.01){ pCam.fov+= (pv.fov-pCam.fov)*Math.min(1,dt*10); pCam.updateProjectionMatrix(); }
      pCam.lookAt(Math.sin(pv.yaw)*Math.cos(pv.pitch), Math.sin(pv.pitch), -Math.cos(pv.yaw)*Math.cos(pv.pitch));
      renderer.render(pScene,pCam);
    }
    requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);
  return {setCar,setPaint,setMode,setPhoto,get mode(){return mode;}};
}
window.AutoShowroom = Showroom;
})();
