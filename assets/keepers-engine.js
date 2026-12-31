function buildEngine(size=650){
const T=THREE,ren=new T.WebGLRenderer({alpha:true,antialias:true,preserveDrawingBuffer:true}),scene=new T.Scene,cam=new T.OrthographicCamera(-255,255,255,-255,1,2000);
ren.setSize(size,size,false);cam.position.z=900;
let root,neck,body,ears,fluff,tail,materials,texs,model=-1,cache={},epoch=0;
async function build(i){
let ticket=++epoch;
if(model===i)return true;
let imgs=await (cache[i]??=Promise.all(keeperViews[i].map(src=>new Promise((res,rej)=>{let pic=new Image;pic.onload=()=>res(pic);pic.onerror=()=>rej(new Error("image load failed: "+src));pic.src=src;}))));
if(ticket!==epoch)return false;
if(root){scene.remove(root);root.traverse(x=>{if(x.geometry)x.geometry.dispose()});materials.forEach(m=>m.dispose());texs.forEach(t=>t.dispose())}
model=i;texs=imgs.map(img=>{let tex=new T.Texture(img);tex.needsUpdate=true;tex.flipY=false;tex.anisotropy=2;return tex});materials=[];ears=[];fluff=[];
function group(p,x=0,y=0,z=0){let g=new T.Group;p.add(g);g.position.set(x,y,z);return g}
root=group(scene);body=group(root);neck=group(body,0,101,85);
function part(par,typ,x,y,z,w,h,d,b=1){
let mat=new T.ShaderMaterial({uniforms:{fr:{value:texs[0]},si:{value:texs[1]},ba:{value:texs[2]},kind:{value:typ},hand:{value:b},blink:{value:0}},vertexShader:`varying vec3 v;varying vec3 norm;void main(){v=position;norm=normalMatrix*normal;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,fragmentShader:`varying vec3 v;varying vec3 norm;uniform sampler2D fr,si,ba;uniform float kind,hand,blink;
vec3 getC(sampler2D tx,vec2 pt){vec4 rgba=texture2D(tx,clamp(pt/420.,.002,.998));return mix(vec3(.999,.949,.922),rgba.rgb,smoothstep(.1,.85,rgba.a));}
void main(){vec3 n=normalize(norm);float X=v.x,Y=-v.y,Z=v.z;vec3 fur=vec3(1.,.965,.933),col=fur;float lit=1.;
if(kind==0.){float y=261.+Y*143.;vec3 f=getC(fr,vec2(210.+X*153.,clamp(y,187.,339.)));vec3 s=getC(si,vec2(clamp(207.-Z*155.,55.,340.),clamp(y,213.,341.)));vec3 back=getC(ba,vec2(210.-X*151.,clamp(y,152.,344.)));
float fweight=smoothstep(.51,.63,Z)*smoothstep(183.,201.,y)*(1.-smoothstep(305.,344.,y));float sweight=smoothstep(.765,.87,abs(X))*smoothstep(206.,222.,y)*(1.-smoothstep(301.,329.,y));
col=mix(fur,f,fweight);col=mix(col,s,sweight);float foot=smoothstep(313.,417.,y);col=mix(col,getC(fr,vec2(151.+X*28.,clamp(y,333.,399.))),foot*(.63+.37*smoothstep(.06,.41,abs(X))));col*=1.-.08*exp(-pow(abs(y-181.)/13.,2.))*smoothstep(.38,.94,Z);}
if(kind==1.){vec2 p=vec2(210.+X*107.,111.+Y*72.);vec2 e=vec2(abs(p.x-210.)-55.,p.y-110.);vec3 f=getC(fr,vec2(clamp(p.x,114.,306.),clamp(p.y,74.,171.)));
if(blink>.01&&abs(e.x)<20.&&abs(e.y)<18.){float cover=1.-smoothstep(.85,1.,length(e/vec2(20.,18.)));f=mix(f,vec3(1.,.954,.911),cover*blink);float line=(1.-smoothstep(1.,2.2,abs(e.y-.034*e.x*e.x)))*(1.-smoothstep(8.,11.,abs(e.x)));f=mix(f,vec3(.23,.08,.08),blink*line);}
col=mix(fur,f,smoothstep(.15,.52,Z)*smoothstep(66.,94.,p.y)*(1.-smoothstep(70.,82.,abs(p.x-210.))));}
if(kind==2.){
float u=X*hand;float q=Z*.835-u*.55;float z=Z*.55+u*.835;
vec2 pos=vec2(199.-q*92.+14.*Y,104.+Y*96.);
vec3 outer=getC(si,pos);
vec3 inner=getC(fr,vec2(53.-u*43.,101.+Y*78.));
vec3 back=getC(ba,vec2(82.-u*72.,103.+Y*87.));
col=mix(outer,inner,smoothstep(.15,.6,-u)*smoothstep(.05,.6,Z));
col=mix(col,back,smoothstep(.20,.84,-Z));
float rr=length(vec2(q,Y));float arc=sin(10.8*rr-atan(Y,q));
col+=vec3(.13,.11,.073)*smoothstep(.95,1.,arc)*smoothstep(.1,.32,rr)*smoothstep(.2,.55,z);
col+=vec3(.3,.26,.24)*pow(max(0.,dot(n,normalize(vec3(-.32,.77,.54)))),23.);
lit=.94+.105*n.y;}
if(kind==3.)col=mix(fur,vec3(1.,.64,.58),(1.-smoothstep(.50,.80,length(vec2(X,Y))))*smoothstep(.22,.65,Z));
if(kind==4.)col=getC(ba,vec2(210.-X*31.,250.+Y*32.));
if(kind==5.)col=mix(fur,getC(fr,vec2(151.+X*29.,clamp(380.+Y*32.,350.,410.))),.85);
float grain=fract(sin(dot(gl_FragCoord.xy,vec2(78.233,12.9898)))*43758.5);
float rim=pow(1.-abs(n.z),2.);col=col*lit*(.94+.071*n.y-.038*n.x+.058*n.z)+vec3(.03,.003,.0)*(1.-n.y)+(kind==2.?.32:.074)*rim+(grain-.5)*.048;gl_FragColor=vec4(col,1.);}`});materials.push(mat);
let g=new T.SphereGeometry(1,80,52),p=g.attributes.position;
for(let j=0;j<p.count;j++){
let X=p.getX(j),Y=p.getY(j),Z=p.getZ(j),a=Math.atan2(Z,X),r=Math.hypot(X,Z);
if(typ===0){
let t=(1-Y)/2, levels=[[0,137,0,0,69],[.09,114,85,90,55],[.27,55,100,121,39],[.44,-5,132,141,15],[.62,-70,155,158,2],[.77,-126,141,145,0],[.85,-161,115,122,1],[.936,-203,96,100,1],[.975,-210,68,70,1],[1,-209,0,0,0]];
let k=0;while(levels[k+1][0]<t)k++;let l=levels[k],u=levels[k+1],f=(t-l[0])/(u[0]-l[0]);
function interp(h){let b=levels[Math.max(k-1,0)],c=levels[Math.min(k+2,levels.length-1)],q=u[0]-l[0];return l[h]+(u[h]-l[h])*f*f*(3-2*f)+f*(1-f)*q*((1-f)*(u[h]-b[h])/(u[0]-b[0])-f*(c[h]-l[h])/(c[0]-l[0]))}
let foot=T.MathUtils.smoothstep(t,.76,.955),ax=Math.cos(a),az=Math.sin(a),gather=foot*Math.pow(Math.abs(Math.sin(2*a)),2);
let x=interp(2)*ax*(1+.31*gather),z=interp(3)*az*(1+.31*gather),y=interp(1)+foot*21*(1-Math.tanh(Math.abs(x)/25)*Math.tanh(Math.abs(z)/25));
X=x/w;Z=(z+interp(4))/d;Y=(y+51)/h
}else if(typ===1){
X*=1-.23*Y;Z*=1-.08*Y;let nose=Math.exp(-X*X*6-(Y+.08)**2*6)*Math.max(0,Z);Z+=.128*nose;Y=Y*(1+.13*(1-Y*Y))+.055*nose;
}else if(typ===2){
let toward=X*b*.835+Z*.55,across=Z*.835-X*b*.55,rad=Math.hypot(across,Y),v=Math.atan2(Y,across);
let ridge=Math.max(0,toward)**2*(.038*Math.sin(rad*9.7-v)*Math.min(1,rad*7)-.105*Math.exp(-rad*rad*26));
X+=ridge*b*.74;Z+=ridge*.673;X*=1+.09*Y;Z-=Y*.10;
}else if(typ===3){Y*=1-.24*X*b;Z+=.15*X*X}
p.setXYZ(j,X,Y,Z)}
g.computeVertexNormals();let o=new T.Mesh(g,mat);o.position.set(x,y,z);o.scale.set(w,h,d);par.add(o);return o}
part(body,0,0,-51,0,152,143,155);part(neck,1,0,0,25,106,74,90);
tail=group(body,0,-42,-132);part(tail,4,0,0,-31,34,34,35);
for(let a of [-1,1]){
let horn=part(neck,2,126*a,4,-74,83,103,103,a);horn.rotation.z=-a*.028;
let ear=group(neck,a*89,0,59);ears.push(ear);part(ear,3,23*a,-4,0,33,17,16).rotation.z=-a*.34;
}
for(let k=-1;k<=1;k++)fluff.push(part(neck,6,k*40,65-8*Math.abs(k),55,29,k?18:23,33));return true}
function pose(yaw,pitch=0,nod=0,lean=0,blink=0,wiggle=0){
if(!root)return;root.rotation.set(0,yaw,0);neck.rotation.set(-.035+Math.max(-.04,Math.min(.04,pitch+nod)),Math.max(-.075,Math.min(.075,lean)),-lean*.36,'YXZ');tail.rotation.x=.25*wiggle;ears.forEach((o,j)=>o.rotation.z=(j?1:-1)*wiggle*.26);materials.forEach(m=>m.uniforms.blink.value=blink);ren.render(scene,cam)}
return {build,pose,cv:ren.domElement}}