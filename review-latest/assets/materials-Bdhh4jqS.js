import{C as e,G as t,H as n,X as r,_ as i,at as a,ct as o,dt as s,g as c,j as l,mt as u,rt as d,st as f,x as p}from"./three-BFE_VS0T.js";(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))n(e);new MutationObserver(e=>{for(let t of e)if(t.type===`childList`)for(let e of t.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&n(e)}).observe(document,{childList:!0,subtree:!0});function t(e){let t={};return e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t}function n(e){if(e.ep)return;e.ep=!0;let n=t(e);fetch(e.href,n)}})();function m(r){let i=e=>{let t=r.getObjectByName(e);if(!t)throw Error(`缺少家具 `+e);return t};i(`Dining5_3`).position.y+=.11;for(let e of[`north`,`south`,`east`,`west`]){let t=i(`Dining_table_apron_`+e);t.scale.y*=.45,t.position.y+=.023}for(let e of[`north`,`south`])for(let t=0;t<4;t++){let n=i(`Dining_`+e+`_chair`+(t?`00`+t:``));n.position.x+=(1.5-t)*.06,n.position.z+=e===`south`?.1:-.04}i(`Kitchen_sink_rim`).position.y+=.024,i(`Kitchen_sink_basin`).position.y+=.027;for(let e of[`Lounger_oak_frame`,`Lounger_cushion`,`Reclined_lounger_back`])for(let t of[``,`001`])i(e+t).position.x+=.65;let a=(e,r,i,a,o,s,l,u,d)=>{let f=new n(new c(a,o,s),new t({color:i}));return f.name=r,f.position.set(l,u,d),e.add(f),f},o=new l;o.name=`Laptop`,o.position.set(6.37,.95,-2),i(`Room8Desk`).add(o),a(o,`Laptop_base`,7964302,.3,.018,.4,0,.009,0),a(o,`Laptop_keyboard`,2239281,.16,.005,.35,.017,.02,0),a(o,`Trackpad`,0xabb5b7,.065,.005,.14,-.097,.02,0);let s=a(o,`Laptop_lid`,2503480,.016,.275,.402,.164,.152,0);s.rotation.z=-.18;let u=a(s,`Laptop_display`,1187880,.004,.244,.374,-.009,0,0);u.material.emissive.set(4623009),u.material.emissiveIntensity=0;for(let[i,o,s]of[[`Primary`,6.68,3.1],[`Child`,4.73,-.75]]){let c=new l;c.name=i+`BedLamp`,c.position.set(o,.63,s),r.add(c),a(c,`Foot`,8608059,.16,.025,.16,0,.013,0),a(c,`Stem`,0xb78d56,.023,.28,.023,0,.15,0);let u=new n(new e(.093,.135,.17,24),new t({color:0xffebc0}));u.name=i+`Shade`,u.position.y=.3,c.add(u)}}var h={sunny:{top:`#2f8cd4`,horizon:`#dceef3`,ground:`#c8d2c7`,cloud:`#fff9ee`,shade:`#aebec8`,coverage:.3,opacity:.9,sun:1},cloudy:{top:`#7da7bb`,horizon:`#dae6e3`,ground:`#c1cac1`,cloud:`#f0f1e8`,shade:`#a5b3b6`,coverage:.55,opacity:.94,sun:.42},overcast:{top:`#8b9ca4`,horizon:`#cfd8d5`,ground:`#b4bdb7`,cloud:`#d8ddda`,shade:`#899497`,coverage:.9,opacity:1,sun:0},rain:{top:`#596c73`,horizon:`#a6b2b1`,ground:`#8e9a96`,cloud:`#c1c9c7`,shade:`#6d787a`,coverage:1,opacity:1,sun:0}},g=`
  varying vec3 vDirection;
  void main() {
    vDirection = normalize(position);
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }`,_=`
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
  }`,v=class{mesh;material;sun=new u(0,1,0);constructor(){this.material=new f({vertexShader:g,fragmentShader:_,side:1,depthTest:!1,depthWrite:!1,toneMapped:!1,uniforms:{uTop:{value:new p},uHorizon:{value:new p},uGround:{value:new p},uCloud:{value:new p},uShade:{value:new p},uSunColor:{value:new p(`#fff3d6`)},uSunDirection:{value:new u(0,1,0)},uCoverage:{value:.23},uCloudOpacity:{value:.86},uSunStrength:{value:1},uTime:{value:0}}}),this.mesh=new n(new o(78,48,32),this.material),this.mesh.frustumCulled=!1,this.mesh.renderOrder=-1e3}update(e,t,n,r,i){let a=h[e],o=.62+.38*n,s=this.material.uniforms;s.uTop.value.set(a.top).multiplyScalar(o),s.uHorizon.value.set(a.horizon).multiplyScalar(o),s.uGround.value.set(a.ground).multiplyScalar(o),s.uCloud.value.set(a.cloud).multiplyScalar(o),s.uShade.value.set(a.shade).multiplyScalar(o),s.uCoverage.value=a.coverage,s.uCloudOpacity.value=a.opacity,s.uSunStrength.value=a.sun*n,s.uSunDirection.value.copy(this.sun.copy(t).normalize()),i&&s.uSunColor.value.copy(i),s.uTime.value=r}follow(e){this.mesh.position.copy(e.position)}},y=[`floor`,`wood`,`linen`,`grass`,`paving`,`roof`,`tile`],b={floor:{surface:`floor`,tile:2.3,normal:.85},wood:{surface:`wood`,normal:.72},linen:{surface:`linen`,normal:.55},grass:{surface:`grass`,tile:4.4,normal:.72},slab:{surface:`paving`,tile:2.35,normal:.82},tile:{surface:`tile`,tile:2.25,normal:.7},roof_tile:{surface:`roof`,tile:2.1,normal:.48}};async function x(e){let t=new s,n=`./textures/`,r=await Promise.all(y.map(async r=>{let[i,o,s]=await Promise.all([t.loadAsync(n+r+`_color.jpg`),t.loadAsync(n+r+`_normal.jpg`),t.loadAsync(n+r+`_rough.jpg`)]);i.colorSpace=a;for(let t of[i,o,s])t.wrapS=t.wrapT=d,t.flipY=!1,t.anisotropy=Math.min(8,e),t.needsUpdate=!0;return[r,{color:i,normal:o,roughness:s}]}));return Object.fromEntries(r)}function S(e,t){let n=e.geometry.clone(),r=n.getAttribute(`position`),a=new Float32Array(r.count*2);for(let e=0;e<r.count;e++)a[e*2]=r.getX(e)/t,a[e*2+1]=r.getZ(e)/t;n.setAttribute(`uv`,new i(a,2)),e.geometry=n}function C(e,t,n){let r=n[t.surface];e.map=r.color,e.normalMap=r.normal,e.roughnessMap=r.roughness,e.normalScale.setScalar(t.normal??1),e.color.set(t.tint??`#ffffff`),e.roughness=1,e.needsUpdate=!0}function w(e,n){let r=new Set;e.traverse(e=>{let i=e;if(!i.isMesh)return;let a=Array.isArray(i.material)?i.material:[i.material];for(let e of a){if(!(e instanceof t))continue;let a=b[e.name];a&&(a.tile&&S(i,a.tile),r.has(e)||(C(e,a,n),r.add(e)))}})}function T(e,t){C(e,{surface:`grass`,normal:.64},t)}function E(){let e=new r(220,220),t=e.getAttribute(`position`),n=new Float32Array(t.count*2);for(let e=0;e<t.count;e++)n[e*2]=t.getX(e)/4.4,n[e*2+1]=t.getY(e)/4.4;return e.setAttribute(`uv`,new i(n,2)),e}export{v as a,x as i,w as n,h as o,E as r,m as s,T as t};