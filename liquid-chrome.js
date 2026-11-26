/* Procedural liquid metal. No models, textures or external runtime required. */
(() => {
  'use strict';
  const canvas = document.querySelector('#liquid-chrome');
  const backdrop = document.querySelector('.site-backdrop');
  if (!canvas || !backdrop) return;
  const motion = matchMedia('(prefers-reduced-motion: reduce)');
  const finePointer = matchMedia('(pointer:fine)');
  let gl, program, buffer, uniforms;
  let frame = 0, visible = true, lost = false, failed = false;
  let last = 0, lastPaint = 0, elapsed = 0, width = 0, height = 0;
  let targetX = 0, targetY = 0, pointerX = 0, pointerY = 0;
  const vertex = `
    attribute vec2 aPosition;
    void main() { gl_Position = vec4(aPosition, 0.0, 1.0); }
  `;
  const fragment = `
    precision highp float;
    uniform vec2 uResolution;
    uniform vec2 uPointer;
    uniform float uTime;
    uniform float uScale;
    mat2 rotate(float a) { float c=cos(a), s=sin(a); return mat2(c,-s,s,c); }
    vec3 local(vec3 p) {
      p.xz = rotate(uPointer.x + sin(uTime*.12)*.12) * p.xz;
      p.yz = rotate(uPointer.y - .13) * p.yz;
      p.xy = rotate(-.22 + sin(uTime*.16)*.045) * p.xy;
      return p;
    }
    float surface(vec3 world) {
      vec3 p=local(world);
      // Slow domain warping produces connected, flowing folds rather than separate balls.
      p += .105*sin(p.yzx*2.6 + vec3(uTime*.28,-uTime*.22,uTime*.19));
      vec3 q=p/vec3(1.38,1.02,.86);
      float folds=sin(p.x*3.9+p.y*2.3+uTime*.31)
                 *sin(p.y*3.2-p.z*2.1-uTime*.23)
                 *sin(p.z*3.6+p.x*1.7+uTime*.18);
      return (length(q)-1.0)*.78 + folds*.12;
    }
    vec3 normalAt(vec3 p) {
      const float e=.0018;
      return normalize(vec3(surface(p+vec3(e,0,0))-surface(p-vec3(e,0,0)),
                            surface(p+vec3(0,e,0))-surface(p-vec3(0,e,0)),
                            surface(p+vec3(0,0,e))-surface(p-vec3(0,0,e))));
    }
    float panel(float position,float center,float width) {
      return exp(-pow(abs(position-center)/width,4.0));
    }
    vec3 studio(vec3 r) {
      float longitude=atan(r.x,r.z);
      vec3 light=vec3(.025,.026,.035);
      // Reflected studio softboxes create long, sharp metallic ribbons.
      light+=vec3(.91,.93,1.0)*panel(longitude,-.75,.22)*smoothstep(-.8,.2,r.y)*1.6;
      light+=vec3(.68,.57,.91)*panel(longitude,1.15,.38)*(.5+.5*r.y)*1.15;
      light+=vec3(.96,.93,.88)*panel(r.y,.72,.12)*.95;
      light+=vec3(.44,.56,.66)*panel(longitude,-2.1,.27)*.65;
      light+=vec3(.52,.46,.69)*panel(r.y,-.54,.14)*.4;
      light+=vec3(.06,.055,.08)*max(r.y,0.0);
      return light;
    }
    void main() {
      vec2 uv=(2.0*gl_FragCoord.xy-uResolution)/uResolution.y;
      uv.y+=.06;
      uv/=uScale;
      vec3 ro=vec3(0.0,0.0,4.7),rd=normalize(vec3(uv,-2.6));
      // Intersect a bounding sphere first to skip empty background pixels.
      float b=dot(ro,rd),disc=b*b-dot(ro,ro)+3.35;
      if(disc<0.0){gl_FragColor=vec4(0.0);return;}
      float distance=max(0.0,-b-sqrt(disc));
      float farEdge=-b+sqrt(disc);
      bool hit=false;
      for(int i=0;i<72;i++){
        vec3 p=ro+rd*distance;
        float stepSize=surface(p);
        if(stepSize<.0014){hit=true;break;}
        distance+=stepSize*.72;
        if(distance>farEdge)break;
      }
      if(!hit){gl_FragColor=vec4(0.0);return;}
      vec3 p=ro+rd*distance,n=normalAt(p);
      vec3 reflection=reflect(rd,n);
      float fresnel=pow(1.0-max(dot(n,-rd),0.0),5.0);
      vec3 metal=studio(reflection);
      float cavity=clamp(surface(p+n*.12)/.12,.4,1.0);
      metal*=mix(.72,1.0,cavity);
      metal+=vec3(.16,.13,.24)*fresnel;
      metal+=vec3(.018,.019,.024)*max(dot(n,normalize(vec3(-1,2,3))),0.0);
      metal=metal/(metal+vec3(.7));
      metal=pow(metal,vec3(.85));
      gl_FragColor=vec4(metal,1.0);
    }
  `;
  function fallback() {
    failed = true;
    cancelAnimationFrame(frame); frame = 0;
    backdrop.classList.add('chrome-fallback');
    backdrop.classList.remove('chrome-ready');
    canvas.style.opacity = '0';
  }
  function shader(type, source) {
    const item = gl.createShader(type);
    gl.shaderSource(item, source); gl.compileShader(item);
    if (!gl.getShaderParameter(item, gl.COMPILE_STATUS)) {
      const reason = gl.getShaderInfoLog(item); gl.deleteShader(item);
      throw new Error(reason || 'Chrome shader compilation failed');
    }
    return item;
  }
  function initialize() {
    try {
      gl = canvas.getContext('webgl', { alpha:true, antialias:true, depth:false,
        stencil:false, premultipliedAlpha:false, powerPreference:'low-power' });
      if (!gl) return fallback();
      const precision = gl.getShaderPrecisionFormat(gl.FRAGMENT_SHADER, gl.HIGH_FLOAT);
      if (!precision || !precision.precision) return fallback();
      const vs = shader(gl.VERTEX_SHADER, vertex), fs = shader(gl.FRAGMENT_SHADER, fragment);
      program = gl.createProgram();
      gl.attachShader(program, vs); gl.attachShader(program, fs); gl.linkProgram(program);
      gl.deleteShader(vs); gl.deleteShader(fs);
      if (!gl.getProgramParameter(program, gl.LINK_STATUS)) throw new Error('Chrome shader linking failed');
      gl.useProgram(program);
      buffer = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
      gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1,-1,1,-1,-1,1,-1,1,1,-1,1,1]), gl.STATIC_DRAW);
      const position = gl.getAttribLocation(program, 'aPosition');
      gl.enableVertexAttribArray(position); gl.vertexAttribPointer(position,2,gl.FLOAT,false,0,0);
      uniforms = Object.fromEntries(['uResolution','uPointer','uTime','uScale'].map(name=>[name,gl.getUniformLocation(program,name)]));
      gl.disable(gl.DEPTH_TEST); gl.clearColor(0,0,0,0);
      failed = false; lost = false;
      resize();
      backdrop.classList.remove('chrome-fallback'); backdrop.classList.add('chrome-ready');
      canvas.style.opacity = '1';
      request();
    } catch (error) { console.warn('Liquid chrome fallback:',error.message); fallback(); }
  }
  function resize() {
    if (!gl || lost || failed) return;
    const box=canvas.getBoundingClientRect();
    width=Math.max(1,box.width); height=Math.max(1,box.height);
    // Cap fragment workload independently from the screen's pixel density.
    const mobile=width<650,pixelBudget=mobile?650000:1800000;
    const ratio=Math.min(devicePixelRatio||1,mobile?1.5:1.5,Math.sqrt(pixelBudget/(width*height)));
    canvas.width=Math.max(1,Math.round(width*ratio));canvas.height=Math.max(1,Math.round(height*ratio));
    gl.viewport(0,0,canvas.width,canvas.height);
    request();
  }
  function request() {
    if (!frame && !failed && !lost && visible && !document.hidden) frame=requestAnimationFrame(render);
  }
  function render(now) {
    frame=0;
    if (failed || lost || !visible || document.hidden) {last=0;return;}
    if (!motion.matches && lastPaint && now-lastPaint<32) {request();return;}
    lastPaint=now;
    const dt=last?Math.min((now-last)/1000,.05):1/60;
    last=now;
    if (!motion.matches) elapsed+=dt;
    const ease=1-Math.exp(-dt*5);
    pointerX=motion.matches?0:pointerX+(targetX-pointerX)*ease;
    pointerY=motion.matches?0:pointerY+(targetY-pointerY)*ease;
    gl.useProgram(program);
    gl.uniform2f(uniforms.uResolution,canvas.width,canvas.height);
    gl.uniform2f(uniforms.uPointer,pointerX,pointerY);
    gl.uniform1f(uniforms.uTime,motion.matches?0:elapsed);
    gl.uniform1f(uniforms.uScale,Math.max(1.6,Math.min(2.7,(width/height)*1.65)));
    gl.drawArrays(gl.TRIANGLES,0,6);
    if (!motion.matches) request();
  }
  window.addEventListener('pointermove',e=>{
    if (motion.matches || !finePointer.matches) return;
    const limit=Math.PI*6/180;
    const b={left:0,top:0,width:window.innerWidth,height:window.innerHeight};
    targetX=Math.max(-1,Math.min(1,(e.clientX-b.left)/b.width*2-1))*limit;
    targetY=Math.max(-1,Math.min(1,(e.clientY-b.top)/b.height*2-1))*limit;
  },{passive:true});
  document.addEventListener('pointerleave',()=>{targetX=targetY=0;});
  document.addEventListener('visibilitychange',()=>{
    if(document.hidden){cancelAnimationFrame(frame);frame=0;last=0;}else request();
  });
  motion.addEventListener('change',()=>{targetX=targetY=0;last=0;request();});
  window.addEventListener('resize',resize,{passive:true});
  canvas.addEventListener('webglcontextlost',e=>{e.preventDefault();lost=true;fallback();});
  canvas.addEventListener('webglcontextrestored',initialize);
  initialize();
})();
