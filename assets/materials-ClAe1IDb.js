import{K as e,S as t,U as n,Z as r,at as i,ct as a,dt as o,mt as s,rt as c,st as l,v as u}from"./three-C7yoH_-5.js";(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))n(e);new MutationObserver(e=>{for(let t of e)if(t.type===`childList`)for(let e of t.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&n(e)}).observe(document,{childList:!0,subtree:!0});function t(e){let t={};return e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t}function n(e){if(e.ep)return;e.ep=!0;let n=t(e);fetch(e.href,n)}})();var d={sunny:{top:`#2f8cd4`,horizon:`#dceef3`,ground:`#c8d2c7`,cloud:`#fff9ee`,shade:`#aebec8`,coverage:.3,opacity:.9,sun:1},cloudy:{top:`#7da7bb`,horizon:`#dae6e3`,ground:`#c1cac1`,cloud:`#f0f1e8`,shade:`#a5b3b6`,coverage:.55,opacity:.94,sun:.42},overcast:{top:`#8b9ca4`,horizon:`#cfd8d5`,ground:`#b4bdb7`,cloud:`#d8ddda`,shade:`#899497`,coverage:.9,opacity:1,sun:0},rain:{top:`#596c73`,horizon:`#a6b2b1`,ground:`#8e9a96`,cloud:`#c1c9c7`,shade:`#6d787a`,coverage:1,opacity:1,sun:0}},f=`
  varying vec3 vDirection;
  void main() {
    vDirection = normalize(position);
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }`,p=`
  uniform vec3 uTop;
  uniform vec3 uHorizon;
  uniform vec3 uGround;
  uniform vec3 uCloud;
  uniform vec3 uShade;
  uniform vec3 uSunColor;
  uniform vec3 uSunDirection;
  uniform float uCoverage;
  uniform float uCloudOpacity;
  uniform float uSunStrength;
  uniform float uTime;
  varying vec3 vDirection;

  float hash(vec2 p) {
    return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453);
  }
  float noise(vec2 p) {
    vec2 i = floor(p), f = fract(p);
    f = f * f * (3.0 - 2.0 * f);
    return mix(mix(hash(i), hash(i + vec2(1.0, 0.0)), f.x),
      mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0)), f.x), f.y);
  }
  float fbm(vec2 p) {
    float value = 0.0, amplitude = .5;
    for (int i = 0; i < 5; i++) {
      value += amplitude * noise(p);
      p = p * 2.03 + vec2(17.1, 9.2);
      amplitude *= .5;
    }
    return value;
  }

  void main() {
    vec3 dir = normalize(vDirection);
    float up = clamp(dir.y, 0.0, 1.0);
    vec3 color = mix(uHorizon, uTop, pow(smoothstep(0.0, .38, up), .65));
    color = mix(color, uGround, smoothstep(0.0, 1.0, clamp(-dir.y / .17, 0.0, 1.0)));

    float sun = max(dot(dir, normalize(uSunDirection)), 0.0);
    color += uSunColor * (pow(sun, 900.0) * 2.1 + pow(sun, 12.0) * .11) * uSunStrength;

    vec2 uv = dir.xz / (max(dir.y, .02) + .27);
    float drift = uTime * .0035;
    float broad = fbm(uv * .62 + vec2(drift, drift * .38));
    float fine = fbm(uv * 1.7 - vec2(drift * .62, 0.0));
    float threshold = .52 - uCoverage * .2;
    float clouds = smoothstep(threshold, threshold + .22, broad * .74 + fine * .26);
    float fade = smoothstep(.0, .05, dir.y) * (1.0 - smoothstep(.76, 1.0, dir.y));
    clouds *= fade * uCloudOpacity;

    vec3 cloudColor = mix(uShade, uCloud, smoothstep(.28, .82, fine));
    color = mix(color, cloudColor, clouds);
    color = mix(color, uHorizon, .20 * (1.0 - smoothstep(.0, .17, abs(dir.y))));
    gl_FragColor = vec4(color, 1.0);
  }`,m=class{mesh;material;sun=new s(0,1,0);constructor(){this.material=new l({vertexShader:f,fragmentShader:p,side:1,depthTest:!1,depthWrite:!1,toneMapped:!1,uniforms:{uTop:{value:new t},uHorizon:{value:new t},uGround:{value:new t},uCloud:{value:new t},uShade:{value:new t},uSunColor:{value:new t(`#fff3d6`)},uSunDirection:{value:new s(0,1,0)},uCoverage:{value:.23},uCloudOpacity:{value:.86},uSunStrength:{value:1},uTime:{value:0}}}),this.mesh=new n(new a(78,48,32),this.material),this.mesh.frustumCulled=!1,this.mesh.renderOrder=-1e3}update(e,t,n,r){let i=d[e],a=.62+.38*n,o=this.material.uniforms;o.uTop.value.set(i.top).multiplyScalar(a),o.uHorizon.value.set(i.horizon).multiplyScalar(a),o.uGround.value.set(i.ground).multiplyScalar(a),o.uCloud.value.set(i.cloud).multiplyScalar(a),o.uShade.value.set(i.shade).multiplyScalar(a),o.uCoverage.value=i.coverage,o.uCloudOpacity.value=i.opacity,o.uSunStrength.value=i.sun*n,o.uSunDirection.value.copy(this.sun.copy(t).normalize()),o.uTime.value=r}follow(e){this.mesh.position.copy(e.position)}},h=[`floor`,`wood`,`linen`,`grass`,`paving`,`roof`,`tile`],g={floor:{surface:`floor`,tile:2.3,normal:.85},wood:{surface:`wood`,normal:.72},linen:{surface:`linen`,normal:.55},grass:{surface:`grass`,tile:4.4,normal:.72},slab:{surface:`paving`,tile:2.35,normal:.82},tile:{surface:`tile`,tile:2.25,normal:.7},roof_tile:{surface:`roof`,tile:2.1,normal:.48}};async function _(e){let t=new o,n=`./textures/`,r=await Promise.all(h.map(async r=>{let[a,o,s]=await Promise.all([t.loadAsync(n+r+`_color.jpg`),t.loadAsync(n+r+`_normal.jpg`),t.loadAsync(n+r+`_rough.jpg`)]);a.colorSpace=i;for(let t of[a,o,s])t.wrapS=t.wrapT=c,t.flipY=!1,t.anisotropy=Math.min(8,e),t.needsUpdate=!0;return[r,{color:a,normal:o,roughness:s}]}));return Object.fromEntries(r)}function v(e,t){let n=e.geometry.clone(),r=n.getAttribute(`position`),i=new Float32Array(r.count*2);for(let e=0;e<r.count;e++)i[e*2]=r.getX(e)/t,i[e*2+1]=r.getZ(e)/t;n.setAttribute(`uv`,new u(i,2)),e.geometry=n}function y(e,t,n){let r=n[t.surface];e.map=r.color,e.normalMap=r.normal,e.roughnessMap=r.roughness,e.normalScale.setScalar(t.normal??1),e.color.set(t.tint??`#ffffff`),e.roughness=1,e.needsUpdate=!0}function b(t,n){let r=new Set;t.traverse(t=>{let i=t;if(!i.isMesh)return;let a=Array.isArray(i.material)?i.material:[i.material];for(let t of a){if(!(t instanceof e))continue;let a=g[t.name];a&&(a.tile&&v(i,a.tile),r.has(t)||(y(t,a,n),r.add(t)))}})}function x(e,t){y(e,{surface:`grass`,normal:.64},t)}function S(){let e=new r(220,220),t=e.getAttribute(`position`),n=new Float32Array(t.count*2);for(let e=0;e<t.count;e++)n[e*2]=t.getX(e)/4.4,n[e*2+1]=t.getY(e)/4.4;return e.setAttribute(`uv`,new u(n,2)),e}export{m as a,_ as i,b as n,d as o,S as r,x as t};