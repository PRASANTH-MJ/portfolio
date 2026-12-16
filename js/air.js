/* The air of the film: one full-screen shader behind every scene.
   Smoke, a warm light source, embers and a wet reflective floor. Scenes only change its mix. */
window.AIR = (function () {
  var cv = document.getElementById('air'), gl = cv.getContext('webgl', { antialias: false, alpha: false, powerPreference: 'high-performance' });
  if (!gl) return { draw: function () {}, size: function () {} };
  var FS = [
    'precision highp float;uniform vec2 R;uniform float T,fog,flr,emb,lit;uniform vec3 tint;uniform vec2 sun,par;',
    'float h(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}',
    'float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}',
    'float f4(vec2 p){float a=.5,s=0.;for(int i=0;i<4;i++){s+=a*n(p);p=mat2(1.6,1.2,-1.2,1.6)*p+3.1;a*=.5;}return s;}',
    'vec3 room(vec2 p){',
    ' float q=f4(p*1.5+vec2(T*.03,-T*.05)+par*.3);float s=f4(p*2.1+q*1.7+vec2(-T*.04,T*.02));',
    ' float d=length((p-sun)*vec2(.8,1.));float g=exp(-d*2.1);',
    ' return tint*(g*lit*(.45+.9*s)+smoothstep(.35,.95,s)*fog*(.25+g));}',
    'float sparks(vec2 p){float o=0.;for(int i=0;i<3;i++){float k=float(i);vec2 q=p*(3.+k*2.)+par*(1.+k);q.y-=T*(.22+.1*k);q.x+=sin(T*.3+q.y*1.3+k)*.25;',
    ' vec2 c=floor(q),u=fract(q)-.5;float r=h(c+k*17.);vec2 w=vec2(h(c+3.1),h(c+7.7))-.5;',
    ' o+=step(.72,r)*smoothstep(.055*r,.0,length(u-w*.7))*(.5+.5*sin(T*(1.+r*3.)+r*40.));}return o;}',
    'void main(){vec2 uv=gl_FragCoord.xy/R;vec2 p=(gl_FragCoord.xy-.5*R)/min(R.y,R.x*1.3);',
    ' vec3 c=room(p);float hz=-.27;',
    ' if(p.y<hz&&flr>0.){float z=(hz-p.y);vec2 m=vec2(p.x+(n(vec2(p.x*26.,z*120.))-.5)*.05,hz+z*.8);',
    '  float wet=.5+.5*n(vec2(p.x*7./(z+.12),3./(z+.06)));',
    '  float st=pow(n(vec2(p.x*13.,1.)),3.)*exp(-z*4.5);',
    '  vec3 r=room(m)*wet*.9+tint*st*wet*.75;',
    '  float e=length(vec2(p.x-sun.x*.4,(z-.17)*2.9));',
    '  r+=tint*(smoothstep(.006,.0,abs(e-.62))*.5+smoothstep(.004,.0,abs(e-.5))*.28+smoothstep(.003,.0,abs(e-.86))*.22)*wet;',
    '  c=mix(c,r,flr*smoothstep(0.,.02,z));}',
    ' c+=mix(tint,vec3(1.,.6,.4),.5)*sparks(p)*emb;',
    ' vec2 v=uv-.5;c*=1.-dot(v,v)*1.15;c+=(h(gl_FragCoord.xy+fract(T)*61.)-.5)*.028;',
    ' gl_FragColor=vec4(c+vec3(.014,.008,.008),1.);}'].join('\n');
  function sh(t, s) { var o = gl.createShader(t); gl.shaderSource(o, s); gl.compileShader(o); if (!gl.getShaderParameter(o, gl.COMPILE_STATUS)) console.error(gl.getShaderInfoLog(o)); return o; }
  var P = gl.createProgram(); gl.attachShader(P, sh(gl.VERTEX_SHADER, 'attribute vec2 a;void main(){gl_Position=vec4(a,0,1);}')); gl.attachShader(P, sh(gl.FRAGMENT_SHADER, FS)); gl.linkProgram(P); gl.useProgram(P);
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW); gl.enableVertexAttribArray(0); gl.bindAttribLocation(P, 0, 'a'); gl.vertexAttribPointer(gl.getAttribLocation(P, 'a'), 2, gl.FLOAT, false, 0, 0);
  var U = {}; ['R', 'T', 'fog', 'flr', 'emb', 'lit', 'tint', 'sun', 'par'].forEach(function (k) { U[k] = gl.getUniformLocation(P, k); });
  return {
    size: function () { var k = Math.min(1, 1100 / innerWidth) * (innerWidth < 760 ? 1.2 : 1); cv.width = innerWidth * k; cv.height = innerHeight * k; gl.viewport(0, 0, cv.width, cv.height); },
    draw: function (t, m, par) {
      gl.uniform2f(U.R, cv.width, cv.height); gl.uniform1f(U.T, t);
      gl.uniform1f(U.fog, m.fog); gl.uniform1f(U.flr, m.flr); gl.uniform1f(U.emb, m.emb); gl.uniform1f(U.lit, m.lit);
      gl.uniform3f(U.tint, m.r, m.g, m.b); gl.uniform2f(U.sun, m.sx, m.sy); gl.uniform2f(U.par, par.x * .08, par.y * -.05);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
    }
  };
})();
