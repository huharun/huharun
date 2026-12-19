import{$ as e,Bt as t,Ct as n,Dt as r,E as i,G as a,M as o,N as s,Nt as c,O as l,St as u,Ut as d,W as f,Wt as p,Z as m,_ as h,c as g,et as _,g as v,gt as y,h as b,j as x,k as S,lt as C,mt as w,o as T,p as E,rt as D,v as ee,w as O,wt as k,x as te,yt as ne,z as re}from"./flight-DAvj4R1H.js";import{c as ie,l as A,r as ae,t as oe}from"./interiorKit-DI7ht9fb.js";var j=Math.PI*2,se=[.033,.047,.062],M=[.12,.15,.18],N=[.27,.32,.33],ce=[1,.23,.13],P=[.27,.91,.82],F=[1,.54,.26],I=[1,.89,.73],L=(e,t)=>[Math.sin(e)*t,Math.cos(e)*t],le=1650,ue=58,de=160,R=j/de;function z(e,t,n){let r=t*R,i=Math.cos(r),a=Math.sin(r),[o,s]=L(r,le+n*ue),c=(t,n,c,l,u,d,f,p=!1)=>{let m=o+i*t+a*n,h=s-a*t+i*n;(p?e.box:e.solid)(m,(c+l)/2,h,u,l-c,d,r,f,p)};return{place:c,mast:(t,n,r,l)=>{c(t,n,r,r+3,5,5,M),c(t,n,r+3,l,1.2,1.2,N),c(t,n,l-.4,l+1,1.5,1.5,ce,!0),e.beacons.push(o+i*t+a*n,l+1,s-a*t+i*n)}}}function et(e){{let{place:t,mast:n}=z(e,2,1);t(0,0,0,14,86,62,[-5,.36,.5]),t(-27,-3,14,184,24,42,[-4,.13,.86]),t(26,4,14,161,26,40,[-1,.31,.34]),t(-1,0,129,145,28,26,[-4,.76,.6]),t(-1,0,128,130,29,27,P,!0);for(let e of[-1,1])t(-38,e*21-3,16,185,3,2,N,!0),t(38,e*20+4,16,162,2,2,M,!0),t(-27,-3,174+e*4,175+e*4,25,43,P,!0);n(-27,-3,184,204),e.flush()}{let{place:t,mast:n}=z(e,-2,1);t(0,0,0,16,76,64,[-5,.82,.1]),t(5,0,16,178,26,28,[-4,.34,.7]);for(let e=0;e<4;e++){let n=76+28*e;t(-29+6*e,0,16,n,6,51-5*e,[-1,.16*e,.2]),t(-29+6*e,0,n,n+2,6,51-5*e,M,!0)}t(6,0,178,182,44,42,N),t(6,0,182,197,42,40,[-4,.27,.16]),t(6,0,197,199,45,43,M),t(6,0,196,197,43,41,F,!0);for(let e of[-1,1])t(17,14*e,18,178,1,1,F,!0);n(6,0,199,230),e.flush()}{let{place:t,mast:n}=z(e,31,-4);for(let e=0;e<6;e++){let n=17*e,r=96-13*e;t(0,e*6.5,n,n+17,114,r,[-3,.11*e,.24]),t(0,e*6.5,n+16,n+17,117,r+2,M,!0),t(0,e*13-49,n+15,n+16,105,2,I,!0)}n(-38,30,102,121),e.flush()}{let{place:t}=z(e,53,5);t(0,0,0,36,144,88,[-5,.84,.14]),t(52,0,36,64,40,86,[-5,.56,.3]);for(let e=0;e<7;e++)t(-63+14*e,0,36,42,9,78,[-4,.26,.32]),t(-63+14*e,0,42,43,10,80,M,!0);for(let e of[-23,23]){let n=e<0?93:78;t(52,e,64,n,10,10,[-6,.12,.04]),t(52,e,n-3,n-2,10.5,10.5,F,!0)}e.flush()}{let{place:t,mast:n}=z(e,67,0);t(0,0,0,42,84,62,[-1,.2,.88]),t(0,0,42,158,16,19,M);for(let e=0;e<4;e++){let n=63+26*e,r=111-19*e;t(0,0,n,n+5,r,16,N),t(0,0,n+2,n+3,r+.7,16.5,P,!0),t(0,0,n-5,n+9,23,26,[-4,.2*e,.78])}n(0,0,158,200),e.flush()}{let{place:t}=z(e,-69,-4);t(0,-48,0,69,132,24,[-5,.77,.19]);for(let e of[-1,1])t(e*54,14,0,48,24,100,[-3,.12,.32]),t(e*54,19,48,89,16,16,M),t(e*42,14,36,37,1,100,F,!0);t(0,19,89,99,140,18,[-4,.68,.25]),t(0,19,88,89,141,19,F,!0),e.flush()}{let{place:t,mast:n}=z(e,-52,0);t(0,0,0,148,31,52,[-5,.82,.41]);for(let e=0;e<5;e++){let n=(e%2?-1:1)*(19+3*e),r=6+28*e;t(n,0,r,r+21,92,62,[-4,.19*e,.81]),t(n,0,r-1,r,93,63,N,!0),t(n,0,r+19,r+20,92.5,62.5,P,!0)}n(0,0,148,169),e.flush()}{let{place:t,mast:n}=z(e,-34,5);t(0,0,0,27,102,102,[-6,.13,.52]),t(0,0,27,133,41,41,[-6,.39,.71]),t(0,0,133,145,73,73,[-6,.74,.31]),t(0,0,145,161,92,92,[-6,.57,.91]),t(0,0,161,165,62,62,[-6,.4,.67]),n(0,0,165,183),e.flush()}}function tt(e){let t=2*Math.tan(R/2);for(let n=0;n<de;n++){let r=n*R,i=(i,a,o,s,c)=>{let l=(i+a)/2,[u,d]=L(r,l);e.box(u,(o+s)/2,d,t*l,s-o,a-i,r,[-7,c,n])};i(1273,2027,-38,-4,0),i(1320,1980,-54,-38,0),i(1273,1508,-4,0,1),i(1510,1800,-4,0,2),i(1802,2027,-4,0,3),i(1271,1273,-15,-10,4),i(2027,2029,-15,-10,5),n%20==19&&e.flush()}et(e)}function nt(e){let t=[];for(let e of[-2,3]){let n=[];for(let t=0;t<=400;t++){let r=t*j/400,[i,a]=L(r,le+e*ue+Math.sin(r*14)*7);n.push(new p(i,(e===3?77:26)+Math.sin(r*7)*6,a))}t.push(n)}for(let n=0;n<8;n++){let r=[];for(let e=0;e<=36;e++){let t=1285+e*20,[i,a]=L(n*j/8+Math.sin(e*.29)*.009,t);r.push(new p(i,49+Math.sin(e*.18)*6,a))}t.push(r);for(let t of[0,36]){let{x:i,y:a,z:o}=r[t],s=n*j/8,c=(t,n,r,c,l,u,d)=>{e.solid(i+Math.cos(s)*t+Math.sin(s)*r,a+n,o-Math.sin(s)*t+Math.cos(s)*r,c,l,u,s,d)},l=t?F:P,u=[-1,.35,.58];c(0,-a/2-1,0,39,a-2,22,u);for(let e of[-1,1])c(e*15,9,0,9,23,22,u),c(e*12,10,0,.75,18,23,l);c(0,25,0,40,10,22,M),c(0,21,0,32,.7,23,l),c(0,30,0,40,.8,22,N),c(0,11,t?8:-8,22,21,4,se)}}let{box:n,solid:r,insert:i,flush:a}=e,o=[],s=[],c=[];for(let e of t){for(let t=1;t<e.length;t++){let l=e[t-1],u=e[t],d=l.clone().lerp(u,.5),f=l.distanceTo(u),{x:p,y:m,z:h}=d,g=Math.atan2(u.x-l.x,u.z-l.z),_=-Math.asin((u.y-l.y)/f),v=Math.cos(g),y=-Math.sin(g),b=(e,t,r,i,a,o=!0)=>{n(p+v*e,m+t,h+y*e,r,i,f+.38,g,a,o,_)};b(0,0,18,2.1,M,!1),b(0,1.09,17.4,.07,[-2,0,0],!1),b(0,1.25,.32,.27,N),i(p,m,h,18,4+Math.abs(u.y-l.y),f,g),t%3==1&&r(p,m/2,h,3,m,3,g,M);for(let e of[-1,1]){b(e*8.6,1.47,.45,1.07,N),b(e*8.61,2.04,.51,.18,e===1?F:I),b(e*8.99,-.21,.17,.6,[.71,.26,.13],!1),b(e*4.4,1.154,.12,.04,N);for(let t=0;t<2;t++){let n=e*(2.28+t*4.02);o.push(l.x+n*v,l.y+1.87,l.z+n*y),s.push(u.x+n*v,u.y+1.87,u.z+n*y),c.push(e,t*.49)}}t%32==0&&a()}a()}return{from:o,to:s,phases:c}}var rt=`
  uniform float time;
  attribute vec3 destination;
  attribute vec2 lane;
  vec3 travel(vec3 origin){
    float t=fract(time*lane.x*(.72+lane.y*.39)+lane.y);
    return mix(origin,destination,t);
  }
`;function it(t,n,i,a,s){let c=new o,l=new T;c.setIndex(l.index),c.setAttribute(`position`,l.attributes.position),c.setAttribute(`normal`,l.attributes.normal),c.setAttribute(`origin`,new x(new Float32Array(i),3)),c.setAttribute(`destination`,new x(new Float32Array(a),3)),c.setAttribute(`lane`,new x(new Float32Array(s),2)),c.instanceCount=i.length/3;let u=new r({uniforms:n,vertexShader:`
      ${rt}
      attribute vec3 origin;
      varying vec3 paint;
      void main(){
        vec3 p=travel(origin);
        if(distance(cameraPosition,p)>530.) {
          gl_Position=vec4(2.,2.,2.,1.);
          return;
        }
        vec3 along=normalize(destination-origin);
        vec3 across=normalize(vec3(along.z,0.,-along.x));
        float roof=position.y+.5;
        p+=across*position.x*(2.-roof*.56)+along*position.z*(4.6-roof*1.75);
        p.y+=position.y*1.35;
        paint=mix(vec3(.19,.21,.23),vec3(.4,.46,.49),lane.y*1.8);
        paint*=.63+.37*normal.y;
        if(normal.z>.5)paint=lane.x<0. ? vec3(.86,.09,.04) : vec3(.94,.86,.73);
        gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);
      }
    `,fragmentShader:`
      varying vec3 paint;
      void main(){ gl_FragColor=vec4(paint,1.); }
    `}),d=new e(c,u);d.name=`Traffic`,d.frustumCulled=!1,t.add(d)}function at(e,t,n){let i=new g;i.setAttribute(`position`,new O(n,3));let a=new r({uniforms:t,transparent:!0,blending:2,depthWrite:!1,vertexShader:`
      uniform float pixels;
      varying float strength;
      void main(){
        vec4 p=modelViewMatrix*vec4(position,1.);
        float orbit=smoothstep(300.,1400.,cameraPosition.y);
        strength=mix(.78,.24,smoothstep(300.,1600.,-p.z))+.33*orbit;
        gl_PointSize=clamp(9.*pixels/max(1.,-p.z),3.+orbit*2.,48.);
        gl_Position=projectionMatrix*p;
      }
    `,fragmentShader:`
      varying float strength;
      void main(){
        float r=distance(gl_PointCoord,vec2(.5));
        gl_FragColor=vec4(vec3(1.,.23,.09),strength*exp(-8.*r));
      }
    `});e.add(new y(i,a))}function ot(e,t,n){let{from:i,to:a,phases:o}=nt(e);it(t,n,i,a,o);let s=new g;s.setAttribute(`position`,new O(i,3)),s.setAttribute(`destination`,new O(a,3)),s.setAttribute(`lane`,new O(o,2));let c=new r({uniforms:n,transparent:!0,blending:2,depthWrite:!1,vertexShader:`
      ${rt}
      uniform float pixels;
      varying vec3 headlight;
      void main(){
        vec3 lamp=travel(position)+normalize(destination-position)*2.3;
        vec4 p=modelViewMatrix*vec4(lamp,1.);
        gl_Position=projectionMatrix*p;
        float orbit=smoothstep(340.,1400.,cameraPosition.y);
        gl_PointSize=clamp(2.6*pixels/max(1.,-p.z),1.4+.8*orbit,22.);
        headlight=(lane.x<0.?vec3(1.,.13,.045):vec3(.98,.87,.68)) *
          (1.-smoothstep(350.,1550.,-p.z)*(1.-.83*orbit));
      }
    `,fragmentShader:`
      varying vec3 headlight;
      void main(){
        float r=distance(gl_PointCoord,vec2(.5));
        gl_FragColor=vec4(headlight,1.-smoothstep(.08,.5,r));
      }
    `}),l=new y(s,c);t.add(l),at(t,n,e.beacons);let u=[];for(let t of[-1,1]){let n=t>0?1160:906,r=t>0?247:318,i=t>0?11:6;for(let a=0;a<i;a++){let o=a*j/i-.2*t,[s,c]=L(o,n),l=o+t*Math.PI/2,u=(t,n,i,a,o,u,d)=>{let f=s+Math.cos(l)*t+Math.sin(l)*i,p=c-Math.sin(l)*t+Math.cos(l)*i;e.box(f,r+n,p,a,o,u,l,d)};u(0,0,0,4,3,14,N),u(0,1.7,2,3.2,1.4,7,se),u(0,1.7,5.6,3.2,.65,.3,P),u(0,0,-2,15,.6,4,M),u(0,0,7,3.8,.7,.4,I);for(let e of[-1,1])u(e*6,0,-3,2.6,2.5,6,N),u(e*6,0,-6,2,1.6,.5,ce),u(e*6,0,.2,2,.7,.5,I)}let a=e.flush();a.name=`Commuter lane`,u.push({fleet:a,speed:t*24/n})}return()=>{for(let{fleet:e,speed:t}of u)e.rotation.y=n.time.value*t}}var st=64,B=2.2,ct=6,lt=4800,V=5400;function H(){let e=new Map,t=e=>Math.floor(e/st),n=(e,t)=>e*512+t;function r(r,i){let a=e.get(n(t(r.x),t(r.z)));if(a)for(let e of a){let t=r.y-e.y,n=e.h-Math.abs(t);if(n<=0)continue;let a=(r.x-e.x)*e.c-(r.z-e.z)*e.s,o=e.w-Math.abs(a);if(o<=0)continue;let s=(r.x-e.x)*e.s+(r.z-e.z)*e.c,c=e.d-Math.abs(s);if(!(c<=0)){if(n<=o&&n<=c)r.y=e.y+(t<0?-1:1)*e.h,i.y*t<=0&&(i.y=0);else{let t=(o<c?a:s)<0?-1:1,n=t*(o<c?e.c:e.s),l=t*(o<c?-e.s:e.c),u=Math.min(0,i.x*n+i.z*l);r.x+=n*Math.min(o,c),r.z+=l*Math.min(o,c),i.x-=u*n,i.z-=u*l}}}}return{insert:function(r,i,a,o,s,c,l=0){let u={x:r,y:i,z:a,w:o*.5+B,h:s*.5+B,d:c*.5+B,s:Math.sin(l),c:Math.cos(l)},d=Math.hypot(u.w,u.d);for(let i=t(r-d);i<=t(r+d);i++)for(let r=t(a-d);r<=t(a+d);r++){let t=n(i,r);e.has(t)||e.set(t,[]),e.get(t).push(u)}},advance(e,t,n){let i=Math.max(1,Math.ceil(Math.hypot(t.x,t.y,t.z)*n/B));for(let a=0;a<i;a++){e.x+=t.x*n/i,e.y+=t.y*n/i,e.z+=t.z*n/i,(e.y<ct||e.y>lt)&&(e.y=Math.max(ct,Math.min(lt,e.y)),t.y=0);let a=Math.hypot(e.x,e.z);if(a>V){let n=e.x/a,r=e.z/a,i=Math.max(0,t.x*n+t.z*r);e.x=n*V,e.z=r*V,t.x-=i*n,t.z-=i*r}r(e,t)}}}}function ut(e){let t=new Uint8Array(1048576);for(let n=0;n<512;n+=8){let r=e()>.85;for(let i=0;i<512;i+=8){let a=i%64==0||n%128==0,o=e()<(r?.83:.235)&&!a?60+e()**1.7*195:0,s=a?9:16+13*e();for(let e=0;e<8;e++)for(let r=0;r<8;r++){let c=((n+e)*512+i+r)*4,l=r>1&&r<6&&e>1&&e<6;t[c]=l?o*(1-e*.06):o*.032,t[c+1]=l?s*.44:r<1?4:e===7?38:s,t[c+2]=a?0:255,t[c+3]=255}}}let r=new v(t,512,512);return r.wrapS=r.wrapT=n,r.minFilter=a,r.magFilter=f,r.generateMipmaps=!0,r.needsUpdate=!0,r}function dt(e,t,n){let i=ut(n),a=function(e,t){return new r({uniforms:{...e,facade:{value:t}},vertexShader:`
      varying vec3 pos, dir, code;
      varying vec2 extent, panel;
      void main(){
        mat4 world = modelMatrix * instanceMatrix;
        vec3 dim = vec3(length(instanceMatrix[0].xyz),length(instanceMatrix[1].xyz),length(instanceMatrix[2].xyz));
        vec3 local = position;
        // The two ends of a hull plate follow different radii. Scale each
        // along the tangent to join its neighbours at both the keel and rim.
        if(instanceColor.r==-7.)local.x*=1.+local.z*dim.z/length(instanceMatrix[3].xz);
        pos = (world*vec4(local,1.)).xyz;
        dir = normalize(mat3(world)*(normal/(dim*dim)));
        extent = vec2(abs(normal.x) > .5 ? dim.z : dim.x, dim.y);
        if(abs(normal.y)>.5)extent.y=dim.z;
        if(instanceColor.r==-6.)extent.x=1.65*(dim.x+dim.z);
        panel = uv;
        code = instanceColor;
        gl_Position = projectionMatrix * viewMatrix * vec4(pos,1.);
      }
    `,fragmentShader:`
      varying vec3 pos, dir, code;
      varying vec2 extent, panel;
      uniform sampler2D facade;
      uniform float daylight;
      void main(){
        float dist=distance(pos,cameraPosition);
        float orbit=smoothstep(185.,925.,cameraPosition.y);
        float lit=.5+.5*max(dot(dir,vec3(-.47,.8,-.33)),0.);
        vec3 c;
        if (code.r< -6.5) {
          // Hull material. Each wedge carries its band and angular index.
          float band=floor(code.g+.5), index=floor(code.b+.5);
          vec3 accent=mod(band,2.)<.5 ? vec3(.27,.91,.82) : vec3(1.,.54,.26);
          vec2 cell=panel*max(vec2(1.),floor(extent/vec2(16.,19.)+.5));
          vec2 edge=.5-abs(fract(cell)-.5);
          vec2 aa=max(fwidth(cell),vec2(.001));
          vec2 seam=1.-smoothstep(vec2(.014),vec2(.014)+aa,edge);
          float plate=fract(dot(floor(cell),vec2(.79,.35))+index*.27);
          float detail=1.-smoothstep(.1,.6,max(aa.x,aa.y));
          float joint=max(seam.x,seam.y);
          c=vec3(.102,.13,.147)*lit*(.94+(.22*plate-.58*joint)*detail);
          if(band>=4.){
            // Recessed light strips with dark expansion joints and bay beacons.
            float slot=step(.038,min(panel.x,1.-panel.x));
            float line=step(abs(panel.y-.5),.21);
            c+=accent*slot*(.13+.55*line+.23*orbit);
          } else if(band>0. && dir.y>.5) {
            vec2 p=abs(panel-.5);
            float spoke=step(mod(index,20.),.5);
            // Filter the painted edges independently from the panel seams.
            vec2 blur=max(fwidth(panel),vec2(.0001));
            vec2 offset=p-vec2(.399,.445);
            vec2 width=vec2(.013,.005);
            vec2 marking=smoothstep(-blur,blur,offset+width)-smoothstep(-blur,blur,offset-width);
            float dash=step(.56,fract(panel.y*19.));
            float inset=step(p.x,.35)*step(p.y,.42);
            c*=1.-inset*(.14+.21*spoke);
            c+=accent*(marking.x*(.14+.37*spoke)*(.5+dash*detail)+marking.y*.25);
          }
        } else if (code.r==-2.) {
          // As individual lamps disappear into the distance, keep the network
          // of illuminated expressways visible all the way up to orbit.
          float center=1.-abs(panel.x-.5)*2.;
          c=vec3(.03,.041,.05)+orbit*mix(vec3(.84,.25,.1),vec3(.35,.16,.07),center);
        } else if (code.r<0.) {
          vec3 tint=mix(vec3(1.,.56,.25),vec3(.59,.87,1.),code.b);
          if(abs(dir.y) < .5){
            // Snap the grid to full storeys. Individual lights then line up
            // with their sills instead of being cut off by the building edge.
            float surface=floor(code.r+.5);
            bool curtain=surface==-4.;
            bool apartment=surface==-3.;
            bool hall=surface==-5.;
            vec2 bay=hall?vec2(5.4,5.8):apartment?vec2(3.9,3.4):vec2(2.7,3.85);
            vec2 cell=panel*max(vec2(1.),floor(extent/bay+.5));
            vec2 sampleAt=cell+floor(vec2(code.g,code.g*13.)*64.);
            vec3 pattern=texture2D(facade,sampleAt/64.).rgb;
            // Thin glazing bars and slab edges are visible only within a
            // few blocks. The atlas still supplies filtered windows at orbit.
            vec2 edge=min(panel,1.-panel)*extent;
            vec2 gap=.5-abs(fract(cell)-.5);
            vec2 aa=max(fwidth(cell),vec2(.001));
            vec2 grid=1.-smoothstep(vec2(.018,.032),vec2(.018,.032)+aa,gap);
            grid*=1.-smoothstep(vec2(.09),vec2(.4),aa);
            vec3 base=curtain?vec3(.034,.052,.066):vec3(.082,.089,.099);
            c=base*(.58+.31*daylight+pattern.g)*lit;
            vec3 ray=reflect(normalize(pos-cameraPosition),normalize(dir));
            float horizon=exp(-7.*abs(ray.y+.02));
            float reflected=(.68+.32*sin(ray.x*39.+ray.z*22.))*horizon;
            c+=vec3(.82,.82,.84)*reflected*(curtain?.118:.042);
            c+=grid.x*.038+grid.y*(apartment ? .086 : .048);
            c+=.058*(1.-smoothstep(.05,.48,min(edge.x,edge.y)));
            c+=pattern.r*tint*(hall?.56:1.41-daylight*.35+orbit*3.1)*(.62+.38*panel.y);
          }else{
            float rim=max(abs(panel.x-.5),abs(panel.y-.5));
            c=vec3(.111,.136,.15)*lit+step(.46,rim)*.049;
            c+=tint*orbit*(.035+.32*pow(code.g,6.))*(.75+step(.4,rim));
          }
        } else {
          c=code*mix(lit,1.,smoothstep(.24,.65,max(code.r,max(code.g,code.b))));
        }
        float air=1.-exp(-dist*.00092);
        float mist=exp(-abs(pos.y-73.)*.012);
        vec3 haze=vec3(.188,.224,.242) + daylight*.21;
        float amount=clamp(air*(.79+mist*.32)+mist*.051,0.,1.);
        c+=daylight*lit*vec3(.103,.109,.112);
        c=mix(c,haze,amount*(1.-orbit));
        // Sparse pools of colored haze above the separate districts.
        float pool=.5+.5*sin(pos.x*.008+sin(pos.z*.011)*2.);
        vec3 district=mix(vec3(.018,.053,.082),vec3(.106,.039,.016),pool);
        c+=district*orbit*exp(-abs(pos.y-30.)*.011);
        gl_FragColor=vec4(c,1.);
      }
    `})}(t,i),o=new T(1,1,1),c=.5/Math.cos(Math.PI/8),l=new b(c,c,1,8,1,!1,Math.PI/8),u=[],d=new C,f=[[],[],[]];return{box:function(e,t,n,r,i,a,o,s,c=!1,l=0){d.position.set(e,t,n),d.scale.set(r,i,a),d.rotation.set(l,o,0,`YXZ`),d.updateMatrix(),f[s[0]===-6?2:+c].push({transform:d.matrix.clone(),color:s})},flush:function(){let t=new E,n;return f.forEach((r,i)=>{if(!r.length)return;let c=new s(i===2?l:o,a,r.length);r.forEach((e,n)=>{c.setMatrixAt(n,e.transform),c.setColorAt(n,t.setRGB(...e.color))}),c.computeBoundingSphere(),e.add(c),i===0&&(n=c),u.push({mesh:c,detail:i===1})}),f=[[],[],[]],n},update(e,t){for(let{mesh:n,detail:r}of u){let i=n.boundingSphere,a=r?t===`low`?390:t===`high`?1250:800:1/0;n.visible=!r||e.position.distanceTo(i.center)<i.radius+a}},dispose(){for(let{mesh:e}of u)e.dispose();a.dispose(),i.dispose(),o.dispose(),l.dispose()}}}function en({solid:e,box:t,flush:n}){let r=1020,i=-1500,a=[.71,.77,.8],o=[.28,.32,.36],s=[.15,.19,.24],c=[.34,.98,.87],l=[1,.5,.31];e(r,464,i,17,173,17,0,s),e(r,464,i,39,52,39,0,a);for(let n of[-1,1])t(r,464+n*20,i,40,4,40,0,c),e(r,464+n*73,i,28,20,28,0,o),t(r,464+n*85,i,18,4,18,0,l);for(let n=0;n<72;n++){let u=n*Math.PI/36,d=Math.sin(u),f=Math.cos(u),p=r+d*132,m=i+f*132;e(p,464,m,11.8,14,16,u,n%4?a:s),t(r+d*140,464,i+f*140,10.4,2,1,u,n%4?c:l),t(p,472,m,11.8,2.5,5,u,o),t(p,456,m,11.8,2.5,5,u,o),n%9==0&&(e(r+d*72,464,i+f*72,4,8,110,u,o),e(p,464,m,16,24,22,u,s),t(r+d*143,464,i+f*143,12,10,1,u,l))}n();for(let[r,i,u]of[[-552,335,95],[-1340,977,-2300],[128,1760,1770]]){e(r,i,u,12,15,22,0,o),t(r,i+10,u,2,12,2,0,a),t(r,i+17,u,6,2,6,0,l),t(r,i,u+11,11,9,2,0,s),t(r,i,u+12,4,4,2,0,c);for(let n of[-1,1]){e(r+n*27,i,u,48,1.5,1.5,0,a),e(r+n*30,i,u,42,16,1.7,0,[.062,.14,.32]);for(let e=0;e<8;e++)t(r+n*(9+e*6),i,u,.49,16,1.9,0,a);t(r+n*51,i,u,2,17,2,0,c)}n()}}function tn(t){let n={time:{value:0},daylight:{value:0},pixels:{value:1}},i=5973,a=dt(t,n,function(){return(i=1664525*i+0x3c6ef35f>>>0)/4294967296}),o=H(),s={beacons:[],box:a.box,flush:a.flush,insert:o.insert,solid(e,t,n,r,i,s,c,l){a.box(e,t,n,r,i,s,c,l),o.insert(e,t,n,r,i,s,c)}};(function(t,n){let i=new e(new w(2,2),new r({uniforms:n,depthWrite:!1,vertexShader:`
        varying vec3 ray;
        void main() {
          vec2 screen = position.xy / vec2(projectionMatrix[0][0], projectionMatrix[1][1]);
          ray = vec3(screen, -1.) * mat3(viewMatrix);
          gl_Position = vec4(position.xy, 1., 1.);
        }
      `,fragmentShader:`
        varying vec3 ray;
        uniform float daylight;
        uniform float time;

        float hash(vec2 p) {
          vec3 a = fract(p.xyx * vec3(.1031, .1030, .0973));
          a += dot(a, a.yzx + 33.33);
          return fract((a.x + a.y) * a.z);
        }
        float noise(vec2 p) {
          vec2 a=floor(p), t=fract(p);
          t=t*t*(3.-2.*t);
          return mix(mix(hash(a), hash(a+vec2(1.,0.)),t.x),
                     mix(hash(a+vec2(0.,1.)), hash(a+1.),t.x), t.y);
        }
        float clouds(vec2 p) {
          mat2 m=mat2(1.6,1.2,-1.2,1.6);
          return .54*noise(p) + .27*noise(m*p) + .13*noise(m*m*p) + .06*noise(m*m*m*p);
        }
        float stars(vec2 p,float amount) {
          vec2 cell=floor(p);
          float id=hash(cell);
          vec2 uv=fract(p)-.15-.7*vec2(hash(cell+3.2),hash(cell-5.8));
          return step(1.-amount,id) * exp(-dot(uv,uv)*125.) * (.48+.18*sin(id*3300.+time));
        }
        void main() {
          vec3 d=normalize(ray);
          vec3 center=vec3(0.,-24000.,-29000.) - cameraPosition;
          vec3 n=normalize(center);
          float radius=32400./length(center);
          float limb=dot(d,n)-sqrt(max(0.0,1.-radius*radius));
          float orbit=smoothstep(150.,1250.,cameraPosition.y);
          float air=(1.-orbit)*exp(-abs(d.y)*8.);
          vec3 rgb=vec3(.016,.024,.035);

          if(limb < 0.) {
            vec2 sphere=vec2(atan(d.z,d.x),asin(d.y));
            float band=dot(d,vec3(.28,.80,.40));
            float cloud=clouds(sphere*6.)*exp(-abs(band-.28)*7.);
            rgb+=vec3(.122,.106,.175)*cloud*cloud*2.;
            rgb+=stars(sphere*73.,.05)+stars(sphere*154.,.07)*.62;
            vec3 m=d-normalize(vec3(.752,.32,-1.));
            float moon=1.-smoothstep(.021,.022,length(m));
            float lit=smoothstep(.019,.023,length(m-vec3(.005,-.001,.003)));
            rgb=mix(rgb,vec3(.037,.048,.067)+lit*vec3(.8,.84,.9),moon);
          } else {
            // Ray/sphere intersection makes the rock detail foreshorten at the limb.
            float t=dot(n,d);
            vec3 point=(d*(t-sqrt(max(0.,t*t-1.+radius*radius)))-n)/radius;
            vec2 uv=vec2(atan(point.z,point.x),point.y)*52.;
            float crest=clouds(uv+clouds(uv*2.)*.74);
            float rock=abs(crest-clouds(uv+vec2(.13,.22)));
            rgb=vec3(.027,.038,.043)+vec3(.18,.21,.24)*rock;
            rgb+=vec3(.13,.15,.16)*exp(-limb*21.)*(crest+rock);
          }
          float l=abs(limb);
          vec3 sunDir=normalize(vec3(-.308,.293,-1.));
          float r=length(d-sunDir);
          vec3 edge=mix(vec3(.57,.71,.81),vec3(1.,.49,.24),exp(-r*3.8));
          rgb+=edge*(exp(-l*610.)*.96+exp(-l*120.)*.29+exp(-l*33.)*.055);
          vec3 eclipse=vec3(1.,.57,.32)*(.16*exp(-r*8.)+.98*exp(-r*35.));
          eclipse+=vec3(1.,.89,.72)*(1.-smoothstep(.008,.015,r));
          eclipse+=vec3(.42,.22,.13)*exp(-abs(d.y-sunDir.y)*820.-r*11.);
          rgb+=eclipse*smoothstep(-.004,.004,-limb);
          rgb+=vec3(.17,.198,.214)*air;
          rgb+=vec3(.43,.46,.48)*daylight*(1.-orbit)*(.13 + .54*exp(-abs(d.y)*3.));
          gl_FragColor=vec4(rgb,1.);
        }
      `}));i.name=`Eclipse`,i.renderOrder=100,i.frustumCulled=!1,t.add(i)})(t,n),tt(s);let c=ot(s,t,n);return en(s),{advance:o.advance,update(e,t,r,i,o){r.motion&&!r.reduced&&(n.time.value+=e),n.daylight.value=+(r.theme===`light`),n.pixels.value=o,c(),a.update(t,i)},dispose(){a.dispose();for(let e of t.children)e.isInstancedMesh||(e.geometry?.dispose(),e.material?.dispose());t.clear()}}}var U=2*Math.PI,W=(e,t,n)=>new p(e,t,n),G=`
  uniform sampler2D atlas;
  uniform float elapsed;
  float sampleAt(vec2 p){
    return texture2D(atlas,p/256.).r;
  }
  float cloud(vec2 p) {
    mat2 m=mat2(1.64,1.23,-1.23,1.64);
    return sampleAt(p)*.5+sampleAt(m*p)*.26+sampleAt(m*m*p)*.135
      +sampleAt(m*m*m*p)*.069+sampleAt(m*m*m*m*p)*.036;
  }
  float sum3(vec3 p) {
    return .44*cloud(p.xy)+.31*cloud(p.zy)+.25*cloud(p.xz);
  }
`;function nn(e,t){let{uniforms:n,random:i,place:a}=e,o=a(new w(2,2),new r({depthWrite:!1,uniforms:{...n,tint:{value:W(...t)}},vertexShader:`
      varying vec3 ray;
      void main(){
        vec2 split = position.xy / vec2(projectionMatrix[0][0],projectionMatrix[1][1]);
        ray=vec3(split,-1.) * mat3(viewMatrix);
        gl_Position=vec4(position.xy,1.,1.);
      }
    `,fragmentShader:`
      varying vec3 ray;
      uniform vec3 tint;
      ${G}
      void main(){
        vec3 d=normalize(ray);
        vec2 p=d.xy + d.z*vec2(-.13,.19);
        float f=cloud(p*8.);
        float dust=abs(dot(d,vec3(.39,-.87,-.09))+.36*(f-.55));
        float ridge=exp(-dust*6.)*pow(max(.08,cloud(p*28.+f*2.)),1.7);
        vec3 col=vec3(.009,.013,.023) + tint*(.051*f+ridge*.72);
        col+=vec3(.87,.83,.74)*ridge*.18*(1.-smoothstep(.01,.08,dust));
        gl_FragColor=vec4(col,1.);
      }
    `}));o.frustumCulled=!1,o.renderOrder=10;let s=new g,c=[],l=[];for(let e=0;e<12500;e++){let e=i()*U,t=i()*2-1,n=Math.sqrt(1-t*t),r=.12+.87*i()**4;c.push(Math.cos(e)*n,t,Math.sin(e)*n),l.push(r*(.72+.28*i()),r*.9,r*(.7+.3*i()))}s.setAttribute(`position`,new O(c,3)),s.setAttribute(`color`,new O(l,3));let u=new y(s,new r({transparent:!0,blending:2,depthWrite:!1,vertexShader:`
      attribute vec3 color;
      varying vec3 paint;
      void main() {
        paint=color;
        vec4 p=projectionMatrix*vec4(mat3(viewMatrix)*position,1.);
        gl_Position=p.xyww;
        gl_PointSize=1.+color.y*color.y*2.9;
      }
    `,fragmentShader:`
      varying vec3 paint;
      void main(){
        float r=length(gl_PointCoord-.5);
        gl_FragColor=vec4(paint,exp(-r*r*17.));
      }
    `}));u.frustumCulled=!1,e.root.add(u)}var K=`
  varying vec3 world;
  varying vec3 coord;
  void main(){
    world=(modelMatrix*vec4(position,1.)).xyz;
    coord=position;
    gl_Position=projectionMatrix*viewMatrix*vec4(world,1.);
  }
`,q=new te(.31,0,.28,`ZXY`),J=W(0,1,0).applyEuler(q),rn=W(-.87,.42,.29).normalize(),an=`
  float ringDensity(float r){
    float fine=sampleAt(vec2(r*540.,13.));
    float bands=cloud(vec2(r*79.,11.))*.61+fine*.39;
    float cassini=smoothstep(.018,.028,abs(r-1.761));
    float gap=smoothstep(.005,.01,abs(r-1.96))*smoothstep(.003,.006,abs(r-1.63));
    float main=smoothstep(1.22,1.53,r)*(1.-smoothstep(1.994,2.052,r));
    float tail=smoothstep(2.04,2.07,r)*(1.-smoothstep(2.07,2.14,r));
    return (main*(.24+bands*.96)+tail*.19)*cassini*gap;
  }
`;function Y(e,t,n,i){let{place:a,spheres:o}=e,s=t===`gas`,l=t===`ice`,u=n.clone().multiplyScalar(e.root.scale.x).add(e.root.position),d=e.spheres,f=l?d[0].center.clone().sub(n).normalize():rn,p={...e.uniforms,center:{value:u},radius:{value:i*e.root.scale.x},axis:{value:J},lightDir:{value:f},companion:{value:l?d[1].center.clone().sub(n).normalize():rn},air:{value:s?W(.98,.61,.39):l?W(.57,.85,.84):W(.33,.66,.97)}},m=new c(1,112,72),h=a(m,new r({uniforms:p,defines:s?{GAS:1}:l?{FROST:1}:{},vertexShader:K,fragmentShader:`
      ${G}
      ${an}
      varying vec3 world,coord;
      uniform vec3 center,lightDir,companion,air,axis;

      // Interpolate layers of the noise atlas to avoid projection seams at the poles.
      float volume(vec3 p){
        vec2 xy=p.xy+vec2(37.,17.)*floor(p.z);
        float u=fract(p.z);
        // Slice transitions must not force a coarse mip on otherwise sharp coastlines.
        float lod=max(0.,log2(max(.0001,length(fwidth(p))*.48)));
        return mix(textureLod(atlas,xy/256.,lod).r,textureLod(atlas,(xy+vec2(37.,17.))/256.,lod).r,u*u*(3.-2.*u));
      }
      float terrain(vec3 p) {
        return .48*volume(p)+.26*volume(p.zyx*2.06)+.139*volume(p.yxz*4.32)
          +.081*volume(p.zxy*9.12)+.04*volume(p*18.49);
      }
      void main(){
        vec3 n=normalize(world-center), eye=normalize(cameraPosition-world);
        float horizon=1.-clamp(dot(n,eye),0.,1.);
        float light=dot(n,lightDir);
        vec3 p=normalize(coord);
        float f=terrain(p*11.),detail=terrain(p.yzx*139.);
        vec3 radiance=vec3(0.);
        vec3 paint;
        #ifdef GAS
          vec2 cyclone=(p.xy-vec2(-.26,-.19))*vec2(4.9,10.8);
          float radius=length(cyclone);
          float storm=(1.-smoothstep(.5,1.6,radius))*smoothstep(.25,.72,p.z);
          float angle=4.*storm;
          vec2 spiral=mat2(cos(angle),-sin(angle),sin(angle),cos(angle))*cyclone;
          float lat=p.y*24.+(f-.5)*1.3+.17*detail+spiral.y*storm*1.9;
          float bands=cloud(vec2(p.x*1.6+p.z,lat));
          float threads=cloud(vec2(p.x*4.+p.z*3.,lat*6.8+f*2.));
          float haze=smoothstep(.61,.98,abs(p.y));
          paint=mix(vec3(.24,.105,.081),vec3(.93,.76,.55),smoothstep(.24,.77,bands));
          paint+=.31*(threads-.49)+.16*(detail-.45);
          paint=mix(paint,vec3(.79,.31,.132)+.33*(threads-.49),storm*(1.-smoothstep(.35,.92,radius)));
          paint=mix(paint,vec3(.42,.35,.32)+.43*(f-.47),haze);
          float t=-dot(n,axis)/dot(lightDir,axis);
          float r=length(n+t*lightDir);
          paint*=1.-.68*ringDensity(r)*step(0.,t);
        #elif defined(FROST)
          float shelf=terrain(p*4.+.39*f);
          float cracks=abs(terrain(p*17.+shelf*2.)-.53);
          float ridge=smoothstep(.004,.032,cracks+.012*(detail-.5));
          paint=mix(vec3(.024,.105,.148),vec3(.702,.856,.843),smoothstep(.38,.68,shelf+.11*f));
          paint*=.64+.36*ridge;
          paint+=.36*(detail-.46);
          radiance+=vec3(.08,.19,.22)*(1.-ridge)*smoothstep(.52,.72,f);
          radiance+=paint*max(0.,dot(n,companion))*vec3(.17,.23,.29);
          paint*=vec3(1.,.82,.68);
        #else
          float continents=terrain(p*3.6+(f-.5)*.98+.055*detail);
          float land=smoothstep(.493,.513,continents);
          vec3 sea=mix(vec3(.018,.091,.18),vec3(.072,.36,.43),smoothstep(.40,.50,continents));
          vec3 terrainColor=mix(vec3(.114,.213,.19),vec3(.59,.427,.28),smoothstep(.36,.78,f));
          paint=mix(sea,terrainColor+.237*(detail-.47),land);
          float weather=terrain(p*vec3(12.,30.,14.)+f*2.3+vec3(0.,0.,elapsed*.018));
          float clouds=smoothstep(.5,.728,weather+.095*(detail-.41));
          float cap=smoothstep(.74,.98,abs(p.y)+f*.084);
          paint=mix(paint,vec3(.915,.936,.951),max(cap,clouds));
          float glint=pow(max(0.,dot(reflect(-lightDir,n),eye)),66.);
          radiance+=vec3(.74,.78,.8)*glint*(1.-land)*(1.-clouds);
          float cities=smoothstep(.59,.73,detail)*land*(1.-smoothstep(.51,.585,continents));
          radiance+=vec3(1.,.62,.26)*cities*(1.-clouds)*(1.-smoothstep(-.2,.09,light));
        #endif
        float day=pow(max(0.,light),.55);
        float twilight=smoothstep(-.23,.54,light);
        vec3 col=max(vec3(0.),paint)*(.043+day)+radiance;
        col+=air*pow(horizon,3.7)*(.075+.61*twilight);
        col+=air*pow(horizon,1.63)*twilight*.18;
        gl_FragColor=vec4(col,1.);
      }
    `}),n.x,n.y,n.z);h.name=t+` planet`,h.scale.setScalar(i),s&&h.rotation.copy(q),e.id===`home`&&h.rotation.set(-1.19,.34,.48,`ZXY`),o.push({center:n,radius:i+3}),e.spin.push([h,s?.007:.004]);let g=a(m,new r({uniforms:p,side:1,transparent:!0,depthWrite:!1,blending:2,vertexShader:K,fragmentShader:`
      varying vec3 world;
      uniform vec3 center,air,lightDir;
      uniform float radius;
      void main(){
        vec3 ray=normalize(world-cameraPosition);
        vec3 point=(world-center)/radius;
        vec3 edge=point-dot(ray,point)*ray;
        float height=max(0.,length(edge)-1.);
        float lit=smoothstep(-.26,.6,dot(edge,lightDir));
        float glow=.41*exp(-height*132.)+.12*exp(-height*40.);
        gl_FragColor=vec4(air,glow*(.08+lit)*(1.-smoothstep(.048,.074,height)));
      }
    `}),n.x,n.y,n.z);if(g.name=`Atmospheric limb`,g.scale.setScalar(i*1.075),!s)return;g.rotation.copy(q);let _=a(new k(1.22,2.14,256),new r({uniforms:p,side:2,transparent:!0,depthWrite:!1,forceSinglePass:!0,vertexShader:K,fragmentShader:`
      ${G}
      ${an}
      varying vec3 world;
      varying vec3 coord;
      uniform vec3 center,lightDir;
      uniform float radius;
      void main(){
        float r=length(coord.xy);
        vec3 p=(world-center)/radius;
        float light=.105+.895*smoothstep(.981,1.022,length(p-min(0.,dot(p,lightDir))*lightDir));
        vec3 dust=mix(vec3(.8,.58,.43),vec3(.89,.847,.751),smoothstep(1.45,1.83,r));
        gl_FragColor=vec4(dust*light,ringDensity(r));
      }
    `}),n.x,n.y,n.z);_.scale.setScalar(i),_.quaternion.setFromUnitVectors(W(0,0,1),J)}function on(e,t,n,i){let a={...e.uniforms,color:{value:W(...i)}},o=e.place(new c(1,64,40),new r({uniforms:a,vertexShader:K,fragmentShader:`
      ${G}
      uniform vec3 color;
      varying vec3 world;
      varying vec3 coord;
      void main(){
        vec3 p=normalize(coord);
        float cell=sum3(p*11.+elapsed*.019);
        float grain=cloud(p.xy*88.+p.zy*19.+3.4*cell+elapsed*.049);
        float edge=clamp(dot(normalize(cameraPosition-world),p),0.,1.);
        float convection=.62+.45*cell+.42*(grain-.43);
        float spots=.31*smoothstep(.66,.75,cell+.078*(grain-.5));
        vec3 core=mix(color,vec3(1.24),.36*edge);
        gl_FragColor=vec4(core*(convection-spots)*(.56+.58*sqrt(edge)),1.);
      }
    `}),t.x,t.y,t.z);o.name=`Binary sun`,o.scale.setScalar(n),e.spheres.push({center:t,radius:n+4}),e.place(new w(8,8),new r({uniforms:a,transparent:!0,depthWrite:!1,blending:2,vertexShader:`
      varying vec2 offset;
      void main(){
        offset=position.xy;
        vec4 p=viewMatrix*modelMatrix*vec4(0.,0.,0.,1.);
        p.xy+=offset*length(modelMatrix[0].xyz);
        gl_Position=projectionMatrix*p;
      }
    `,fragmentShader:`
      ${G}
      uniform vec3 color;
      varying vec2 offset;
      void main(){
        float r=length(offset);
        vec2 axis=offset/max(r,.0001);
        float fall=max(0.,r-.96);
        float field=cloud(axis*8.+elapsed*.035);
        float wind=cloud(axis*66.+elapsed*.03+field*2.+fall*.95);
        float stream=smoothstep(.28,.82,field*wind+.13);
        float glow=exp(-fall*9.)*(.14+.71*wind)+exp(-fall*1.95)*(.34+.37*stream);
        glow+=exp(-fall*31.)*smoothstep(.19,.72,wind);
        float flare=exp(-abs(offset.y)*62.)*exp(-fall*1.84)*.46;
        gl_FragColor=vec4(color,(glow+flare)*(1.-smoothstep(2.,4.,r)));
      }
    `}),t.x,t.y,t.z).scale.setScalar(n)}function sn(e){let{random:t,root:n,spheres:i}=e;Y(e,`gas`,W(930,411,-1530),1120);let a=new r({uniforms:e.uniforms,vertexShader:`
      varying vec3 rock,facet;
      varying float value;
      void main(){
        rock=position;
        // Undo the non-uniform instance scale before transforming the normal.
        mat3 basis=mat3(instanceMatrix);
        vec3 sizes=vec3(dot(basis[0],basis[0]),dot(basis[1],basis[1]),dot(basis[2],basis[2]));
        facet=normalize(basis*(normal/sizes));
        value=instanceColor.r;
        gl_Position=projectionMatrix*modelViewMatrix*instanceMatrix*vec4(position,1.);
      }
    `,fragmentShader:`
      varying vec3 rock,facet;
      varying float value;
      ${G}
      void main(){
        vec3 sun=normalize(vec3(-.87,.42,.29));
        float light=max(0.,dot(normalize(facet),sun));
        float grit=cloud(rock.yx*54.+rock.zx*24.);
        float folds=abs(cloud(rock.xz*8.+rock.yz*4.)-.46);
        vec3 rockColor=mix(vec3(.17,.145,.136),vec3(.49,.484,.47),value);
        vec3 gravel=rockColor*(.54+.66*grit+folds);
        gl_FragColor=vec4(gravel*(.115+light*.89)+vec3(.016,.021,.03),1.);
      }
    `}),o=new C,c=new E,l=new ne().setFromUnitVectors(W(0,0,1),J);for(let e=0;e<9;e++){let r=new S(1,3),u=r.attributes.position;for(let t=0;t<u.count;t++){let n=u.getX(t),r=u.getY(t),i=u.getZ(t),a=.88+.13*Math.sin(n*5.2+r*4.4+e)*Math.cos(i*4.2)+.066*Math.cos(n*16+i*11+r*9);u.setXYZ(t,n*a,r*a,i*a)}r.computeVertexNormals();let d=new s(r,a,66);d.name=`Asteroid field`;for(let n=0;n<d.count;n++){let r=(e+t()*.79)*U/9,a=2510+t()**2*565+Math.cos(4*r)*88,s=n<3?29+t()*39:2+t()**2*23,u=(t()-.5)*(n<3?293:137),f=o.position.set(Math.cos(r)*a,Math.sin(r)*a,u).applyQuaternion(l).add(i[0].center);o.rotation.set(t()*U,t()*U,t()*U),o.scale.set(s,s*(.6+.4*t()),s*(.65+.35*t())),o.updateMatrix(),d.setMatrixAt(n,o.matrix),c.setScalar(.15+t()*.55),d.setColorAt(n,c),i.push({center:f.clone(),radius:s*1.08+2})}n.add(d)}}function X(e,t){let n=Math.hypot(e,t-999),r=Math.sin(e*.013+Math.sin(t*.017))+Math.sin(t*.021)+Math.cos((e+t)*.041)*.36,i=127*Math.abs(Math.sin(e*.004)*Math.sin(t*.006+.44))+r*15+9*Math.sin(e*.047)*Math.cos(t*.031);return-.35+m.smoothstep(n,470,1200)*Math.max(0,i)}function Z(e,t,n){return m.lerp(n-2400,X(e,t),m.smoothstep(n,1640,2260))}function cn(e){let t=(e,t=.29,n=.53)=>new D({color:e,metalness:t,roughness:n}),n=e=>new _({color:e,toneMapped:!1}),r=t(4277844),i=t(0xc0c6c7),a=t(1053731),o=t(0xcb7848,.52,.33),s=n(0xff9d63),c=n(9042411),l=new T;return{iron:r,alloy:i,obsidian:a,copper:o,warm:s,cool:c,box:(t,n,r,i,a,o,s,c=0)=>{let u=e.place(l,t,n,r,i);return u.scale.set(a,o,s),u.rotation.y=c,u},drum:(t,n,r,i,a,o,s=a)=>e.place(new b(s,a,o,48),t,n,r,i)}}function ln(t){let{place:n,uniforms:a,motion:o,random:s,spheres:l}=t;Y(t,`ocean`,W(1510,631,-2924),911);let{iron:u,alloy:f,obsidian:p,copper:m,warm:h,cool:g,box:_,drum:v}=cn(t),y=t.linked?new c(2400,144,104):new w(12500,12500,254,254).rotateX(-Math.PI/2),x=y.attributes.position;for(let e=0;e<x.count;e++){let n=x.getX(e),r=x.getZ(e)+(t.linked?1e3:0);t.linked?x.setXYZ(e,n,Z(n,r,x.getY(e)),r):x.setY(e,X(n,r))}t.linked&&l.push({center:W(0,-2400,1e3),radius:2405}),y.computeVertexNormals();let S=new r({uniforms:a,vertexShader:`
      varying vec3 surface, elevation;
      void main(){
        elevation=normal;
        surface=position;
        gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
      }
    `,fragmentShader:`
      varying vec3 surface, elevation;
      ${G}
      // A sunlit rim and a directional bowl at each impact site.
      float crater(vec2 p) {
        vec2 id=floor(p);
        vec2 center=.5+.23*(vec2(sampleAt(id),sampleAt(id+61.))-.5);
        float radius=.095+.265*pow(sampleAt(id+22.),2.);
        vec2 delta=(fract(p)-center)/radius;
        float d=length(delta);
        float rim=1.-smoothstep(.006,.17,abs(d-1.));
        float inner=1.-smoothstep(.62,1.01,d);
        float lit=dot(delta,vec2(-.91,.34));
        return (rim*(.23+.29*lit)-inner*(.21+.46*lit))*(1.-smoothstep(.08,.33,fwidth(p).x));
      }
      float foot(vec2 p,float radius,float height) {
        // Project the contact footprint along the light direction.
        float t=clamp(dot(p,vec2(.95,-.314)),0.,height);
        float dist=length(p-vec2(.95,-.314)*t);
        return smoothstep(radius*.87,radius*1.18,dist);
      }
      void main(){
        vec2 p=surface.xz;
        vec2 local=vec2(abs(p.x),p.y-1000.);
        float f=cloud(p*.019)+.44*cloud(p*.23)+.36*cloud(p*1.42);
        float light=max(0.,dot(normalize(elevation),normalize(vec3(-.92,.42,.17))));
        float shadow=foot(p-vec2(0.,1000.),107.,104.);
        shadow*=foot(p-vec2(-234.,1000.),68.,74.)*foot(p-vec2(234.,1000.),68.,74.);
        shadow*=max(smoothstep(290.,311.,local.x),smoothstep(27.,39.,abs(local.y+5.)));
        float cleared=smoothstep(246.,406.,length(vec2(p.x*.6,p.y-1000.)));
        vec2 q=p+vec2(f,-f)*3.;
        float erosion=crater(q/77.)*.53+crater(q/294.+.39)*cleared;
        float dust=crater(p/18.)*.28;
        vec3 rock=mix(vec3(.256,.241,.245),vec3(.64,.607,.585),clamp(f-.44,0.,1.));
        rock*=max(.15,1.+erosion+dust)*(.15+light)*(.24+.76*shadow);
        gl_FragColor=vec4(rock,1.);
      }
    `});n(y,S).name=`Lunar highlands`;function C(e,t,n,r){v(u,e,r*.36,t,n,r*.72),v(f,e,r*.58,t,n*1.09,r*.24),v(p,e,r*.783,t,n*1.04,r*.189),v(f,e,r*.917,t,n*1.09,r*.13),v(u,e,r,t,n*1.05,r*.17,n*.86),v(m,e,r*1.102,t,n*.73,r*.044),v(f,e,r*1.166,t,n*.64,r*.09,n*.51);for(let i=0;i<40;i++){let a=i*U/40,o=(n,r,i,o,s,c)=>_(n,e+Math.sin(a)*r,i,t+Math.cos(a)*r,o,s,c,a);o(i%10==0?h:g,n*1.044,r*.795,n*.116,r*.045,.64),i%4==0&&(o(f,n*.94,r*.247,n*.18,r*.548,n*.279),o(m,n*1.016,r*.766,n*.114,r*.49,n*.206),o(h,n*1.13,r*.942,n*.091,1.25,.7))}l.push({center:W(e,r*.5,t),radius:n*1.076})}C(0,1e3,101,63);for(let n of[-1,1]){C(n*234,1e3,65,47),_(u,n*146,16,1e3,180,32,45),_(f,n*146,32,1e3,180,3,47),_(h,n*146,27,1023,172,1,1);for(let e=0;e<9;e++)_(m,n*(113+e*8),16,1e3,1,35,49);o.insert(n*146,17,1e3,182,36,49);for(let e=0;e<22;e++)_(u,33*n,1,1117+e*27,2.5,3,2.5),_(e%4?h:g,33*n,3,1117+e*27,2,2,2);let r=n*243;v(u,r,62,857,21,140,8),v(f,r,92,857,16,64,7),v(g,r,92,857,13,3);let a=W(r,155,857),s=new i;s.position.copy(a),s.rotation.x=.82,s.rotation.z=n*.53;let y=Array.from({length:17},(e,t)=>new d(4*t,t*t*.085)),x=new re(y,48);f.side=2,s.add(new e(x,f));let S=new e(new b(2,4,52),u);S.position.y=25;let w=new e(new b(8,4,12),m);w.position.y=53;let T=new e(new c(3),h);T.position.y=61,s.add(S,w,T),t.root.add(s),l.push({center:a,radius:67}),o.insert(r,66,857,39,132,39);for(let e=0;e<4;e++){let t=n*(370+e*64),r=1137;v(u,t,22,r,3,48),_(f,t,46,r,59,3,104).rotation.x=.25;for(let e=0;e<10;e++){let n=e*10-45;_(p,t,48-n*.25,r+n,57,2,9.4).rotation.x=.25}o.insert(t,46,r,60,30,104)}}v(u,0,1,1270,101,2),v(p,0,2,1270,94,2);for(let e of[51,89]){let t=new k(e-2,e,64);t.rotateX(-Math.PI/2),n(t,e===51?g:h,0,3.1,1270)}for(let e of[-16,16])_(f,e,3.15,1270,7,.2,45);_(f,0,3.14,1270,31,.2,7);let T=new ee(1,1),E=new D({color:5262152,metalness:0,roughness:.97});for(let e=0;e<520;e++){let e=(s()-.5)*3200,r=s()*2300;if(Math.abs(e)<650&&r<1300&&r>720||Math.abs(e)<120)continue;let i=2+s()**3*18,a=Math.sqrt(2400**2-e*e-(r-1e3)**2),o=n(T,E,e,t.linked?Z(e,r,a):X(e,r),r);o.scale.set(i,.64*i,i*.88),o.rotation.set(s(),s()*U,s())}}function un(e){let{place:n,spheres:r}=e,{iron:i,alloy:a,copper:o,cool:s,warm:c,box:l}=cn(e);on(e,W(-1840,390,-3510),522,[1.61,.77,.38]),on(e,W(-986,793,-3070),174,[.65,.89,1.31]),Y(e,`ice`,W(1155,213,-550),611);for(let[e,u]of[[850,248],[566,183]]){for(let[r,a,c]of[[u-4,14,i],[u-19,1.75,s],[u+16,3.5,o]])n(new t(r,a,12,100),c,0,176,e).name=`Transit gate`;for(let t=0;t<64;t++){let n=t*U/64,d=Math.cos(n),f=Math.sin(n),p=d*u,m=176+f*u,h=t%8==0;l(h?i:a,p,m,e,h?56:28,12,h?69:32).rotation.z=n,l(h?c:s,p,m,e+(h?35:17),h?51:19,3,2).rotation.z=n,h&&(l(o,p,m,e,47,21,4).rotation.z=n,l(i,p,m,e-51,21,8,46).rotation.z=n),r.push({center:W(p,m,e),radius:h?37:22})}}}function dn(e,t,n,r){let i=new p,a=Math.max(1,Math.ceil(n.length()*r/4));for(let o=0;o<a;o++){e.motion.advance(t,n,r/a);for(let{center:r,radius:a}of e.spheres)r.distanceToSquared(t)>a*a||(i.subVectors(t,r).normalize(),t.copy(r).addScaledVector(i,a),n.addScaledVector(i,-Math.min(0,n.dot(i))));if(e.id===`moon`){let e=X(t.x,t.z)+12;t.y<e&&(t.y=e,n.y=Math.max(0,n.y))}}}function er(t,r,o){let s={moon:ln,belt:sn,stars:un,home:e=>Y(e,`ocean`,W(0,0,0),2760)};if(!Object.hasOwn(s,t))throw Error(`Unknown destination`);let c=new i;c.name=t,o&&(c.position.fromArray(o.offset),c.scale.setScalar(o.scale));let d=(t,n,r=0,i=0,a=0)=>{let o=new e(t,n);return o.position.set(r,i,a),c.add(o),o},p=732,m=()=>(p=Math.imul(1664525,p)+0x3c6ef35f>>>0)/4294967296,g={atlas:{value:function(e){let t=Uint8Array.from({length:65536},()=>Math.floor(e()*256)),r=new v(t,256,256,u);return r.wrapS=r.wrapT=n,r.minFilter=a,r.magFilter=f,r.generateMipmaps=!0,r.needsUpdate=!0,r}(m)},elapsed:{value:0}},_={id:t,root:c,random:m,place:d,uniforms:g,motion:H(),spheres:[],spin:[],linked:!!o};if(!o){let e=new h(0xffebd6,2.46);e.position.set(-.91,.42,.17),c.add(e,new l(0xe2eeff,8549471,.23)),nn(_,{moon:[.31,.41,.55],belt:[.5,.35,.26],stars:[.47,.32,.55],home:[.31,.41,.55]}[t])}return s[t](_),oe(c),r.add(c),{root:c,spheres:_.spheres,ground(e,n){if(t!==`moon`)return;let r=(e.x-c.position.x)/c.scale.x,i=(e.z-c.position.z)/c.scale.x,a=(e.y-c.position.y)/c.scale.x,o=Math.hypot(r,i-1e3);if(a<-840||o>1750)return;let s=Z(r,i,Math.sqrt(2400**2-o**2))+14;a<s&&(e.y=c.position.y+s*c.scale.y,n.y=Math.max(0,n.y))},update(e,t,n){if(!n.reduced&&n.motion){g.elapsed.value+=e;for(let[t,n]of _.spin)t.rotation.y+=e*n}},advance(e,t,n){dn(_,e,t,n)},dispose(){c.removeFromParent(),ae(c)}}}var tr={city:{eye:[490,882,1340],focus:[0,-90,-155]},avenue:{eye:[-1,-144.2,-356],focus:[-3,-124,-532],district:!0},station:{eye:[48,-26,90],focus:[148,-36,76],district:!0},foundry:{eye:[-247.5,-147.2,-209],focus:[-249,-143,-265],district:!0},moon:{eye:[-3170,1105,-1880],focus:[-3050,1082,-2040]},belt:{eye:[2730,1904,-3116],focus:[3158,2019,-4684]},stars:{eye:[2880,2640,3430],focus:[2860,2445,2320]}},nr={home:{offset:[0,-8200,-155],scale:2.08},moon:{offset:[-3050,1050,-2310],scale:.27},belt:{offset:[2730,1830,-3980],scale:.46},stars:{offset:[2860,2250,2300],scale:.46}},Q=-155,rr=-150,$=.39;function ir(t,n){let r=new i;r.name=`Central district`,t.add(r);let a=new D({color:1777705,metalness:.64,roughness:.6}),o=new D({color:4870491,metalness:.71,roughness:.42}),s=new _({color:8381670}),c=new _({color:0xff853d});function l(t,n,i,a,o){let s=new e(t,n);return s.position.set(i,a,o),r.add(s),s}l(new b(515,471,46,128),a,0,-173,Q),l(new b(470,241,39,96),o,0,-213,Q),n(0,2.1,1.2,12.2,4.25,10.4,0),n(0,2.1,11.1,17.72,4.2,10.1,0);for(let[e,t,n]of[[402,-205,s],[258,-231,c]]){let r=l(new k(e-2,e,128),n,0,t,Q);r.rotation.x=t<rr?Math.PI/2:-Math.PI/2}return r}function ar(e){let t=new i;t.name=`Orbital district`,t.position.set(0,rr,Q),t.scale.setScalar($);let n=tn(t),r=t.getObjectByName(`Eclipse`);r.removeFromParent(),r.geometry.dispose(),r.material.dispose();let a=t.getObjectByName(`Traffic`);t.updateMatrix();for(let e of[`origin`,`destination`])a.geometry.attributes[e].applyMatrix4(t.matrix);e.add(t);let o=A(t),s={position:new p},c=new p,l=new p;return{update(e,r,i,c,l){if(o(ie(r.position.length())),!t.visible)return;let u=s.position.copy(r.position).sub(t.position).divideScalar($);a.visible=Math.abs(u.y)<660,n.update(e,s,i,c,l*$)},collide(e,r){c.copy(e).sub(t.position).divideScalar($),c.y>2100||Math.hypot(c.x,c.z)>3020||c.y<6||(l.copy(r).divideScalar($),n.advance(c,l,0),e.copy(c).multiplyScalar($).add(t.position),r.copy(l).multiplyScalar($))},dispose(){n.dispose(),t.removeFromParent()}}}function or(e){let t=new i;t.name=`Near space`,t.visible=!1,e.add(t);let n=H(),r=(e,t,r,i,a,o,s=0)=>n.insert(e,t+250,r,i,a,o,s),a=e.getObjectByName(`Penthouse skyline`);for(let e of a?.userData.solids??[])e.w>1&&e.d>1&&r(e.x,e.y,e.z,e.w,e.h,e.d,e.angle);let o=ir(t,r),s=ar(t),c=A(o),l={moon:`x`,belt:`y`,stars:`z`},u=e.getObjectByName(`Sky · Eclipse Noir`)?.material.uniforms.region.value,d=Object.entries(nr).map(([e,n])=>{let r=er(e,t,n),i=r.spheres.map(({center:e,radius:t})=>({center:e.clone().multiplyScalar(n.scale).add(r.root.position),radius:t*n.scale}));return{id:e,destination:r,bodies:i,reach:Math.max(...i.map(e=>e.center.distanceTo(r.root.position)+e.radius)),fade:A(r.root)}}),f=new p;return{advance:function(e,t,r){let i=Math.max(1,Math.ceil(t.length()*r/1.9));for(let a=0;a<i;a++){e.addScaledVector(t,r/i);let a=Math.hypot(e.x,e.z-Q);if(a<1200&&e.y<690){if(a<793&&e.y<-147.6&&e.y>-235){let n=e.y>-195;e.y=n?-147.6:-235,t.y=n?Math.max(t.y,0):Math.min(t.y,0)}e.y>=rr&&(e.y+=250,n.advance(e,t,0),e.y-=250,s.collide(e,t))}for(let{destination:n,bodies:r,reach:i}of d)if(!(n.root.position.distanceToSquared(e)>i*i)){for(let n of r)n.center.distanceToSquared(e)>n.radius*n.radius||(f.subVectors(e,n.center).normalize(),e.copy(n.center).addScaledVector(f,n.radius),t.addScaledVector(f,-Math.min(0,t.dot(f))));n.ground(e,t)}e.lengthSq()>11500**2&&(f.copy(e).normalize(),e.copy(f).multiplyScalar(11500),t.addScaledVector(f,-Math.max(0,f.dot(t))))}},update(e,n,r,i=`medium`,a=720){let o=n.position,f=o.length();if(t.visible=o.y>6||o.y<-.5||Math.hypot(o.x,o.z)>21,u?.set(0,0,0),!t.visible)return;let p=ie(f);c(p),s.update(e,n,r,i,a);for(let{id:t,destination:i,reach:a,fade:s}of d){let c=o.distanceTo(i.root.position);if(t===`home`)s(Math.max(p,1-m.smoothstep(c,a+480,a+1760)));else{let e=Math.max(1730,a+65),n=Math.max(2660,e+420);s(1-m.smoothstep(c,e,n)),u&&(u[l[t]]=1-m.smoothstep(c,1270,n))}i.root.visible&&i.update(e,n,r)}},dispose(){t.removeFromParent(),s.dispose();for(let{destination:e}of d)e.dispose();ae(o),t.clear()}}}export{or as addOrbit,tr as waypoints};