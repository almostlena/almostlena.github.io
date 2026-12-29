// Żywe tła. Postać leży na wierzchu jako osobna, nieruchoma warstwa (warstwy/*-ja.webp);
// rusza się tylko to, co jest za nią.
{
  const SCENES = {
    kwiaty: 9, lampart: 3, garnitur: 10, torebka: 3, mdleje: 6, mecenas: 3, lodka: 8,
  };
  const VERT = 'attribute vec2 p;varying vec2 u;void main(){u=vec2(p.x*.5+.5,.5-p.y*.5);gl_Position=vec4(p,0.,1.);}';
  const FRAG = `precision highp float;varying vec2 u;uniform sampler2D img;uniform float t,s,gust;uniform int m;
float h(vec2 p){return fract(sin(dot(p,vec2(41.3,289.1)))*43758.5453);}
float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+1.),f.x),f.y);}
float fbm(vec2 p){return n(p)*.5+n(p*2.1)*.3+n(p*4.3)*.2;}
float blob(vec2 c,vec2 r,float e){return 1.-smoothstep(1.-e,1.+e,length((u-c)/r));}
vec4 T(vec2 w){return texture2D(img,clamp(w,.002,.998));}
void main(){vec4 c=T(u);
if(m==2){                                                    // liście na wietrze
 float w=.55+.45*sin(t*.5+u.x*3.)+gust*1.6,a=fbm(u*vec2(9.,10.)+vec2(t*1.1,t*.3)),b=fbm(u*vec2(10.,8.)-vec2(t*.9,-t*.35)+7.);
 float leaf=smoothstep(-.02,.07,c.g-c.b);
 c=T(u+((vec2(a,b)-.5)*.075+vec2(sin(t*1.4+u.y*4.)*.010,0.))*w*leaf); c.rgb*=1.+(fbm(u*4.5+vec2(t*.45,-t*.2))-.42)*1.15*leaf;
}else if(m==3){                                                    // cienie liści przesuwają się po ścianie
 vec2 q=u*vec2(5.,6.5)+vec2(sin(t*.8)*.55+s*.5,cos(t*.6)*.35); q+=(vec2(fbm(q*1.5+t*.28),fbm(q*1.5+9.-t*.23))-.5)*1.5;
 float d=smoothstep(.38,.70,fbm(q*1.1))*(1.-u.y*.45);
 c.rgb*=mix(vec3(1.),vec3(.60,.64,.74),d*.9);
}else if(m==5){                                                    // światła miasta za szybą i latarnie mijane po drodze
 float l=dot(c.rgb,vec3(.3,.6,.1)),win=smoothstep(.70,.74,u.x)*smoothstep(.136,.163,u.y)*(1.-smoothstep(.271,.30,u.y));
 c.rgb*=1.+smoothstep(.25,.7,l)*(n(u*30.+t*2.2)-.4)*2.6; 
 for(int i=0;i<5;i++){float f=float(i),x=1.08-fract(t*(.11+.025*f)+f*.23)*.45;float r=length((u-vec2(x,.17+f*.022))*vec2(1.6,1.9));c.rgb+=win*exp(-r*r*1100.)*mix(vec3(1.,.72,.36),vec3(1.,.35,.25),mod(f,2.))*1.1;}
 float p=fract(t*.24)*2.6-.8;c.rgb+=exp(-pow((u.x+u.y*.35-p)*4.,2.))*vec3(.62,.40,.20)*(1.+gust);
}else if(m==6){                                                    // drobinki kurzu w słońcu
 float g=.5+.5*sin(t*.4);c.rgb*=1.+(fbm(u*2.5+t*.12)-.5)*.22;
 for(int i=0;i<26;i++){float f=float(i);vec2 q=vec2(fract(h(vec2(f,1.))+t*.035*(h(vec2(f,5.))-.3)+sin(t*.5+f)*.012),fract(h(vec2(f,2.))-t*.045*(.4+h(vec2(f,3.)))));float r=length((u-q)*vec2(1.,1.))*(75.+h(vec2(f,4.))*95.);c.rgb+=exp(-r*r)*vec3(1.,.9,.72)*(.6+.5*sin(t*1.3+f*2.))*(.8+gust);}
}else if(m==7){                                                    // odblask wędruje po lustrze
 float x=u.x+u.y*.32,p=fract(t*.16)*2.2-.45;
 c.rgb+=(exp(-pow((x-p)*13.,2.))*.55+exp(-pow((x-p-.13)*34.,2.))*.42)*vec3(1.,.97,.9)*(1.+gust*.6);
}else if(m==8){                                                    // chmury i mewa nad łódką; tylko tam, gdzie jest niebo
 float sky=smoothstep(.10,.26,c.b-c.r)*(1.-smoothstep(.56,.66,u.y));
 vec2 q=u*vec2(2.6,5.2)+vec2(-t*.10-s*.12,t*.012); float k=smoothstep(.47,.74,fbm(q+(fbm(q*1.6+t*.03)-.5)*.9));
 c.rgb=mix(c.rgb,vec3(1.,.985,.97),k*sky*.82);
 for(int i=0;i<2;i++){float f=float(i),x=fract(t*(.045+.012*f)+f*.55)*1.4-.2;vec2 p=(u-vec2(x,.075+f*.05+sin(t*.8+f*2.)*.012))*(24.+f*9.);
  float w=abs(p.x),y=p.y+(.45+.35*sin(t*(5.+f)))*(w-w*w*.55)-.1; c.rgb=mix(c.rgb,vec3(1.),(1.-smoothstep(.07,.15,abs(y)))*(1.-smoothstep(.85,1.,w))*sky);}
}else if(m==9){                                                    // kwiaty kołyszą się, lecą płatki
 float hi=max(c.r,max(c.g,c.b)),kw=smoothstep(.14,.34,hi-min(c.r,min(c.g,c.b)))*smoothstep(.05,.16,u.y),w=.6+.4*sin(t*.6+u.x*4.)+gust*1.5;
 vec2 d=((vec2(fbm(u*8.+vec2(t*.8,t*.2)),fbm(u*8.-vec2(t*.6,-t*.3)+5.))-.5)*.040+vec2(sin(t*1.3+u.y*6.)*.007+s*.008,0.))*w*kw; c=T(u+d);
 for(int i=0;i<14;i++){float f=float(i),y=fract(h(vec2(f,2.))+t*(.045+.04*h(vec2(f,3.))))*1.2-.1;vec2 p=u-vec2(h(vec2(f,1.))+sin(t*.9+f*2.)*.045+s*.03,y);float an=t*(.8+h(vec2(f,6.)))+f;p=mat2(cos(an),-sin(an),sin(an),cos(an))*p*(52.+h(vec2(f,4.))*34.);
  float b=1.-smoothstep(.75,1.,length(p*vec2(1.,1.9+.7*sin(t*1.7+f)))); c.rgb=mix(c.rgb,mix(vec3(1.,.62,.60),vec3(1.,.83,.35),step(.6,h(vec2(f,7.)))),b*.92);}
}else if(m==10){                                                   // lampki i świece migoczą, w powietrzu drobinki
 float l=dot(c.rgb,vec3(.3,.59,.11)),cz=smoothstep(.30,.75,l)*smoothstep(.04,.18,c.r-c.b); c.rgb*=1.+cz*(n(vec2(t*3.1,floor(u.x*6.)))-.35)*1.1;
 vec2 sw=(u-vec2(.905,.563))*vec2(1.,1.33); float fl=.75+.35*n(vec2(t*5.,1.))+.2*gust; c.rgb+=exp(-dot(sw,sw)*260.)*vec3(1.,.62,.26)*fl*.65;
 vec2 la=(u-vec2(-.01,.53))*vec2(1.,1.33); c.rgb+=exp(-dot(la,la)*34.)*vec3(1.,.66,.32)*(.20+.10*sin(t*.9));
 for(int i=0;i<18;i++){float f=float(i);vec2 q=vec2(fract(h(vec2(f,1.))+sin(t*.4+f)*.02),fract(h(vec2(f,2.))-t*.03*(.4+h(vec2(f,3.)))));float r=length(u-q)*(85.+h(vec2(f,4.))*90.);c.rgb+=exp(-r*r)*vec3(1.,.82,.55)*(.45+.4*sin(t*1.2+f*2.));}
}
gl_FragColor=vec4(c.rgb,1.);}`;
  const calm = matchMedia('(prefers-reduced-motion:reduce)');
  const css = document.createElement('style');
  css.textContent = '.z>.lay{position:absolute;inset:0;width:100%;height:100%;object-fit:cover}.lid{position:absolute;background:#c98a76;border-radius:50%;transform:scaleY(0);transform-origin:50% 0;animation:blink 5.2s infinite}.lid:after{content:"";position:absolute;left:8%;right:8%;bottom:6%;height:30%;border-bottom:3px solid #5a2c22;border-radius:0 0 50% 50%}@keyframes blink{0%,91%,97%,100%{transform:scaleY(0)}93%,95%{transform:scaleY(1)}}.still .lid{animation-play-state:paused}@media(prefers-reduced-motion:reduce){.lid{animation:none}}';
  document.head.append(css);

  const start = async (el, mode, frame) => {
    const pic = await createImageBitmap(await (await fetch(el.getAttribute('src'))).blob(), { premultiplyAlpha: 'premultiply' });
    const cv = document.createElement('canvas'); cv.width = Math.min(860, pic.width, Math.round((el.clientWidth || 280) * 1.8)); cv.height = Math.round(cv.width * pic.height / pic.width);
    const gl = cv.getContext('webgl', { antialias: false }); if (!gl) return;
    const pr = gl.createProgram();
    for (const [k, src] of [[gl.VERTEX_SHADER, VERT], [gl.FRAGMENT_SHADER, FRAG]]) {
      const sh = gl.createShader(k); gl.shaderSource(sh, src); gl.compileShader(sh);
      if (!gl.getShaderParameter(sh, gl.COMPILE_STATUS)) throw Error(gl.getShaderInfoLog(sh)); gl.attachShader(pr, sh);
    }
    gl.linkProgram(pr); gl.useProgram(pr);
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    const at = gl.getAttribLocation(pr, 'p'); gl.enableVertexAttribArray(at); gl.vertexAttribPointer(at, 2, gl.FLOAT, false, 0, 0);
    gl.bindTexture(gl.TEXTURE_2D, gl.createTexture());
    for (const [a, b] of [[gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE], [gl.TEXTURE_MIN_FILTER, gl.LINEAR]]) gl.texParameteri(gl.TEXTURE_2D, a, b);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, pic);
    const U = k => gl.getUniformLocation(pr, k), loc = { t: U('t'), s: U('s'), g: U('gust') };
    gl.uniform1i(U('m'), mode); gl.viewport(0, 0, cv.width, cv.height);
    let s = 0, vs = 0, gust = 0, t = 3 + mode * 1.7, last = performance.now(), seen = true;
    const paint = () => { gl.uniform1f(loc.t, t); gl.uniform1f(loc.s, s); gl.uniform1f(loc.g, gust); gl.drawArrays(gl.TRIANGLES, 0, 3); };
    frame.addEventListener('pointermove', e => { vs += Math.max(-30, Math.min(30, e.movementX || 0)) * .11; gust = Math.min(1, gust + .05); });
    frame.addEventListener('pointerdown', () => { vs += 6; gust = 1; });
    new IntersectionObserver(e => { seen = e[e.length - 1].isIntersecting; }).observe(frame);
    const loop = now => {
      const dt = Math.min(.033, (now - last) / 1000); last = now;
      if (seen && !document.body.classList.contains('still')) {
        t += dt; vs += (-s * 60 - vs * 2.6) * dt; s = Math.max(-1.3, Math.min(1.3, s + vs * dt)); gust *= 1 - dt * 1.2; paint();
      }
      requestAnimationFrame(loop);
    };
    cv.className = 'lay'; cv.style.objectPosition = el.style.objectPosition; cv.setAttribute('aria-hidden', 'true');
    paint(); el.after(cv); el.style.visibility = 'hidden'; requestAnimationFrame(loop);
    cv.addEventListener('webglcontextlost', () => { cv.remove(); el.style.visibility = ''; });
  };

  if (!calm.matches) for (const im of document.querySelectorAll('.z img')) {
    const name = im.getAttribute('src').replace('.jpg', ''), z = im.parentElement, frame = im.closest('.photo,#deck') || z;
    if (name === 'osmiornica') {                                      // menedżer mruga
      for (const [x, y, w, h] of [[35.6, 58.6, 18.2, 17.6]]) { const l = document.createElement('span'); l.className = 'lid'; l.style.cssText = `left:${x}%;top:${y}%;width:${w}%;height:${h}%;rotate:-14deg`; z.append(l); }
      continue;
    }
    if (!(name in SCENES)) continue;
    const lay = f => { const e = new Image(); e.alt = ''; e.className = 'lay'; e.style.objectPosition = im.style.objectPosition; e.src = 'warstwy/' + f; return e; };
    const moving = lay(name + '-tlo.jpg'), me = lay(name + '-ja.webp');
    Promise.all([moving, me].map(e => e.decode())).then(() => { im.after(moving, me); return start(moving, SCENES[name], frame); })
      .catch(e => console.warn('Zdjęcie zostaje nieruchome:', e.message));
  }
}
