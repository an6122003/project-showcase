// Hội An street engine: baked light, one drawing shared by all copies, only what the camera sees is drawn
import * as T from 'three';
import { LineSegments2 } from './vendor/lines/LineSegments2.js';
import { LineSegmentsGeometry } from './vendor/lines/LineSegmentsGeometry.js';
import { LineMaterial } from './vendor/lines/LineMaterial.js';
import { Dan, Troi } from './nguoi.js';
import { VAI } from './vai.js';

const DOI = new Set(['hoa', 'hoa2', 'la', 'la2', 'vai_do', 'vai_vang', 'vai_xanh', 'vai_tim', 'vai_hong', 'vai_kem', 'vai_lam']); // seen from both sides
export const U = { uXuong: { value: null }, uDo: { value: null }, uDoA: { value: new T.Vector3() }, uDoK: { value: new T.Vector3() }, uDoN: { value: new T.Vector3(1, 1, 1) }, uDen: { value: new T.Vector3() }, uDenC: { value: new T.Vector3() }, uLE: { value: null }, uLD: { value: null }, uL0: { value: null }, uL1: { value: null }, uMax: { value: 6 }, uMir: { value: 1 }, uK: { value: .85 }, uRefl: { value: null }, uRes: { value: new T.Vector2() }, uReflOn: { value: 1 }, uEnv: { value: .55 }, uT: { value: 0 }, uThem: { value: 0 } };
const VP = `uniform highp sampler2D uLE,uLD;uniform float uMax;attribute float aOff;varying vec3 vE,vWp;varying vec4 vD;
#ifdef LM
attribute vec2 uvl;varying vec2 vLm;
#endif
`;
const VB = `{int id=gl_VertexID+int(aOff+.5);ivec2 q=ivec2(id%2048,id/2048);vec3 e=texelFetch(uLE,q,0).rgb;vE=e*e*uMax;vec4 d=texelFetch(uLD,q,0);vD=vec4((d.xyz*255.-128.)/127.,d.w);
vec4 wp=vec4(transformed,1.);
#ifdef USE_INSTANCING
wp=instanceMatrix*wp;
#endif
vWp=(modelMatrix*wp).xyz;
#ifdef LM
vLm=uvl;
#endif
}
`;
export const FP = `uniform vec3 uDen,uDenC;uniform float uMax,uMir,uK,uEnv,uReflOn,uThem;uniform sampler2D uL0,uL1,uRefl;uniform vec2 uRes;varying vec3 vE,vWp;varying vec4 vD;
#ifdef LM
varying vec2 vLm;
#endif
float h21(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float vn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h21(i),h21(i+vec2(1,0)),f.x),mix(h21(i+vec2(0,1)),h21(i+vec2(1,1)),f.x),f.y);}
`;
const WET = `#ifdef ROAD
float wet=smoothstep(.30,.72,vn(vWp.xz*.55)*.6+vn(vWp.xz*1.9+7.)*.4);roughnessFactor=mix(roughnessFactor*.72,.13,wet);diffuseColor.rgb*=mix(.92,.62,wet);
#endif
`;
export const FB = `#ifdef DONG
vec3 Nq=inverseTransformDirection(normal,viewMatrix);Nq.y*=uMir;vec3 gq=clamp((vec3(vWp.x,abs(vWp.y),vWp.z)-uDoA)*uDoK+.5,vec3(.5),uDoN-.5);
#ifdef NHE
vec3 n2=Nq*Nq,Eb=(n2.x*od(Nq.x>0.?0.:1.,gq)+n2.y*od(Nq.y>0.?2.:3.,gq)+n2.z*od(Nq.z>0.?4.:5.,gq))*vAR.x;vec4 Dq=vec4(0.,1.,0.,0.);
#else
vec3 e0=od(0.,gq),e1=od(1.,gq),e2=od(2.,gq),e3=od(3.,gq),e4=od(4.,gq),e5=od(5.,gq),n2=Nq*Nq;
vec3 Eb=(n2.x*(Nq.x>0.?e0:e1)+n2.y*(Nq.y>0.?e2:e3)+n2.z*(Nq.z>0.?e4:e5))*vAR.x;const vec3 sw=vec3(.3,.6,.1);vec3 gd=vec3(dot(e0-e1,sw),dot(e2-e3,sw),dot(e4-e5,sw));float gs=dot(e0+e1+e2+e3+e4+e5,sw);vec4 Dq=vec4(gd/max(length(gd),1e-5),clamp(length(gd)/max(gs,1e-5)*2.2,0.,1.));
#endif
#else
vec3 Eb=vE;vec4 Dq=vD;
#endif
#ifdef LM
{vec3 e=vLm.x<.5?texture2D(uL0,vec2(vLm.x*2.,vLm.y)).rgb:texture2D(uL1,vec2(vLm.x*2.-1.,vLm.y)).rgb;Eb=e*e*uMax;}
#endif
if(uDenC.x+uDenC.y>0.){vec3 l=vec3(uDen.x,uDen.y*uMir,uDen.z)-vWp;float r2=dot(l,l);Eb+=uDenC*max(dot(inverseTransformDirection(normal,viewMatrix),l)/sqrt(r2)*.8+.2,0.)/(r2+.12);}
{vec3 Lw=normalize(Dq.xyz+1e-5);Lw.y*=uMir;float kd=Dq.w;vec3 Nw=inverseTransformDirection(normal,viewMatrix),Gw=inverseTransformDirection(nonPerturbedNormal,viewMatrix);
float nl=max(dot(Nw,Lw),0.),g=max(dot(Gw,Lw),.20);float md=mix(1.,clamp(nl/g,0.,2.2),kd*uK);
reflectedLight.indirectDiffuse+=(Eb*md+uThem*vec3(.74,.84,1.)*(.62+.38*max(Nw.y,0.)))*material.diffuseColor;

#if !defined(NHE)||defined(ROAD)
vec3 Lv=normalize((viewMatrix*vec4(Lw,0.)).xyz);reflectedLight.indirectSpecular+=Eb*PI*kd/max(g,.35)*max(dot(normal,Lv),0.)*BRDF_GGX(Lv,geometryViewDir,normal,material)*.75;
float occ=clamp(dot(Eb,vec3(.3,.6,.1))*3.2,0.,1.);
#ifdef ROAD
if(uReflOn>.5){vec2 s=gl_FragCoord.xy/uRes;float dist=length(vWp-cameraPosition);vec2 o=(Nw.xz-Gw.xz)*vec2(.10,.16);float lod=mix(4.6,1.6,wet);vec3 rf=vec3(0.);float w=0.;
for(int i=-3;i<=3;i++){float f=float(i);float k=exp(-f*f*.18);vec2 uvr=s+o+vec2(0.,f*mix(.020,.007,wet)/(1.+dist*.05));rf+=min(textureLod(uRefl,clamp(uvr,.002,.998),lod).rgb,vec3(9.))*k;w+=k;}radiance+=rf/w*1.15;}
else radiance+=getIBLRadiance(geometryViewDir,normal,material.roughness)*uEnv*occ;
#else
radiance+=getIBLRadiance(geometryViewDir,normal,material.roughness)*uEnv*occ;
#endif
#endif
}
`;
const LUAV = `attribute vec3 aMau;varying vec2 vU;varying vec3 vN,vP,vC;varying float vH;uniform vec2 uH;uniform float uA;void main(){vU=uv*16.;vC=aMau;vH=(position.y-uH.x)/uH.y;vec4 w=modelMatrix*instanceMatrix*vec4(position,1.);mat3 m=mat3(modelMatrix)*mat3(instanceMatrix);vN=m*vec3(position.x,(vH-.5)*uH.y*uA,position.z);vP=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}`;
const LUAF = `uniform sampler2D map;uniform float uSang;varying vec2 vU;varying vec3 vN,vP,vC;varying float vH;void main(){vec3 n=normalize(vN),v=normalize(cameraPosition-vP);float nv=abs(dot(n,v));float r=abs(fract(vU.x/3.*16.)-.5)*2.;float rib=smoothstep(.80,.97,r);float w=.8;float b=exp(-pow((vH-.52)*2.1,2.));
vec3 c=vC*vC*(.16+1.05*pow(nv,1.35)*b)*(.72+.38*w);c+=vC*vec3(1.,.82,.55)*pow(nv,5.)*b*b*.55;c*=1.-.45*rib;c*=mix(.55,1.,smoothstep(0.,.10,vH)*smoothstep(1.,.90,vH));gl_FragColor=vec4(c*uSang,1.);}`;

const FSV = `varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}`;
const fs = (f, u) => new T.ShaderMaterial({ vertexShader: FSV, fragmentShader: f, uniforms: u, depthTest: false, depthWrite: false });
class Hau { // bloom + film look
  constructor(r) {
    this.r = r; this.cam = new T.OrthographicCamera(-1, 1, 1, -1, 0, 1); this.q = new T.Mesh(new T.PlaneGeometry(2, 2)); this.q.frustumCulled = false; this.sc = new T.Scene(); this.sc.add(this.q); this.kho = new Map();
    this.dn = fs(`uniform sampler2D t;uniform vec2 p;uniform float f;varying vec2 v;void main(){vec3 c=vec3(0.);for(int x=-1;x<=1;x++)for(int y=-1;y<=1;y++){vec3 s=min(texture2D(t,v+vec2(x,y)*p).rgb,vec3(20.));float k=(x==0?2.:1.)*(y==0?2.:1.)/16.;if(f>.5){float l=max(s.r,max(s.g,s.b));s*=smoothstep(.55,1.5,l);}c+=s*k;}gl_FragColor=vec4(c,1.);}`, { t: { value: null }, p: { value: new T.Vector2() }, f: { value: 0 } });
    this.up = fs(`uniform sampler2D t,b;uniform vec2 p;uniform float k;varying vec2 v;void main(){vec3 c=vec3(0.);for(int x=-1;x<=1;x++)for(int y=-1;y<=1;y++)c+=texture2D(t,v+vec2(x,y)*p).rgb*(x==0?2.:1.)*(y==0?2.:1.)/16.;gl_FragColor=vec4(texture2D(b,v).rgb+c*k,1.);}`, { t: { value: null }, b: { value: null }, p: { value: new T.Vector2() }, k: { value: 1 } });
    this.out = fs(`uniform sampler2D t,b;uniform float ex,bl,vg,gr,sd,sat;varying vec2 v;
vec3 agx(vec3 c){const mat3 a=mat3(.842479062253094,.0423282422610123,.0423756549057051,.0784335999999992,.878468636469772,.0784336,.0792237451477643,.0791661274605434,.879142973793104);c=a*c;c=clamp((log2(max(c,1e-10))+12.47393)/(4.026069+12.47393),0.,1.);vec3 x2=c*c,x4=x2*x2;c=15.5*x4*x2-40.14*x4*c+31.96*x4-6.868*x2*c+.4298*x2+.1191*c-.00232;
float l=dot(c,vec3(.2126,.7152,.0722));c=pow(c,vec3(1.28));c=l+(c-l)*sat;const mat3 i=mat3(1.19687900512017,-.0528968517574562,-.0529716355144438,-.0980208811401368,1.15190312990417,-.0980434501171241,-.0990297440797205,-.0989611768448433,1.15107367264116);return pow(max(i*c,0.),vec3(2.2));}
float h(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233))+sd)*43758.5453);}
void main(){vec3 c=texture2D(t,v).rgb+texture2D(b,v).rgb*bl;c*=ex;vec2 q=v-.5;c*=1.-vg*dot(q,q)*1.5;c=agx(c);c=mix(c*12.92,1.055*pow(max(c,0.),vec3(1./2.4))-.055,step(.0031308,c));c+=(h(gl_FragCoord.xy)-.5)*gr;gl_FragColor=vec4(c,1.);}`, { t: { value: null }, b: { value: null }, ex: { value: 1 }, bl: { value: .1 }, vg: { value: .4 }, gr: { value: .022 }, sd: { value: 0 }, sat: { value: 1.25 } });
  }
  rt(k, w, h, o) { let t = this.kho.get(k); if (!t) { t = new T.WebGLRenderTarget(w, h, { type: T.HalfFloatType, depthBuffer: false, ...o }); this.kho.set(k, t); } if (t.width !== w || t.height !== h) t.setSize(w, h); return t; }
  pass(m, t) { this.q.material = m; this.r.setRenderTarget(t); this.r.render(this.sc, this.cam); }
  chay(src, w, h, key, view, o) {
    const L = o.tang ?? 6, d = []; delete o.tang; let s = src; for (let i = 0; i < L; i++) { const W = Math.max(2, w >> (i + 1)), H = Math.max(2, h >> (i + 1)), t = this.rt(key + 'd' + i, W, H); this.dn.uniforms.t.value = s.texture; this.dn.uniforms.p.value.set(1 / s.width, 1 / s.height); this.dn.uniforms.f.value = i ? 0 : 1; this.pass(this.dn, t); d.push(t); s = t; }
    let u = d[L - 1]; for (let i = L - 2; i >= 0; i--) { const t = this.rt(key + 'u' + i, d[i].width, d[i].height); this.up.uniforms.t.value = u.texture; this.up.uniforms.b.value = d[i].texture; this.up.uniforms.p.value.set(1 / u.width, 1 / u.height); this.up.uniforms.k.value = .9; this.pass(this.up, t); u = t; }
    const q = this.out.uniforms; q.t.value = src.texture; q.b.value = u.texture; for (const k in o) q[k].value = o[k]; this.r.setRenderTarget(null); this.r.setViewport(...view); this.r.setScissor(...view); this.r.setScissorTest(true); this.q.material = this.out; this.r.render(this.sc, this.cam); this.r.setScissorTest(false);
  }
}

export async function mo(z, segs, tong) { // undoes the packing of tools/goi.py: gunzip, join the byte planes, add the differences back up
  const q = new Uint8Array(await new Response(new Blob([z]).stream().pipeThrough(new DecompressionStream('gzip'))).arrayBuffer()), ra = new Uint8Array(tong); let p = 0;
  for (const [o, n, c, w] of segs) for (let k = 0, a = w === 1 ? ra.subarray(o, o + n * c) : w === 2 ? new Uint16Array(ra.buffer, o, n * c) : new Uint32Array(ra.buffer, o, n * c); k < c; k++) {
    let v = 0; if (w === 1) for (let i = 0, j = k; i < n; i++, j += c) { const x = q[p + i]; v = (v + ((x >>> 1) ^ -(x & 1))) & 255; a[j] = v; }
    else if (w === 2) for (let i = 0, j = k; i < n; i++, j += c) { const x = q[p + i] | q[p + n + i] << 8; v = (v + ((x >>> 1) ^ -(x & 1))) & 65535; a[j] = v; }
    else for (let i = 0, j = k; i < n; i++, j += c) { const x = (q[p + i] | q[p + n + i] << 8 | q[p + 2 * n + i] << 16 | q[p + 3 * n + i] << 24) >>> 0; v = (v + ((x >>> 1) ^ -(x & 1))) | 0; a[j] = v; } p += n * w;
  } return ra.buffer;
}
export const chung = b => { const c = new T.BufferGeometry(); for (const k in b.attributes) c.setAttribute(k, b.attributes[k]); c.setIndex(b.index); for (const g of b.groups) c.addGroup(g.start, g.count, g.materialIndex); return c; }; // a second shape that uses the same memory (three's own clone() mixes up packed data)
export class Pho {
  constructor(canvas, o = {}) {
    this.U = U; this.o = { msaa: 4, guong: true, cham: false, hoa: 6, ...o }; const r = this.r = new T.WebGLRenderer({ canvas, antialias: false, powerPreference: 'high-performance', preserveDrawingBuffer: !!o.film }); r.outputColorSpace = T.LinearSRGBColorSpace; r.autoClear = false; r.info.autoReset = false;
    this.sc = new T.Scene(); this.goc = new T.Group(); this.sc.add(this.goc); this.tool = new T.Scene(); this.cam = new T.PerspectiveCamera(64, 1, .06, 400); this.cam.rotation.order = 'YXZ'; this.tren = new T.PerspectiveCamera(42, 1, 1, 300); this.hau = new Hau(r); this.mats = {}; this.pc = []; this.th = []; this.t = 0; this.dem = { hien: 0, tong: 0, goi: 0, tri: 0 };
  }
  async tai(base = './data/', tien = () => { }) {
    let got = 0; const tot = 17.2e6, lay = async f => { const r = await fetch(base + f); if (!r.ok) throw new Error(f + ' ' + r.status); const rd = r.body.getReader(), c = []; let n = 0; for (; ;) { const { done, value } = await rd.read(); if (done) break; c.push(value); n += value.length; got += value.length; tien(Math.min(.96, got / tot)); } const b = new Uint8Array(n); let o = 0; for (const x of c) { b.set(x, o); o += x.length; } return b.buffer; };
    const [J, Bz, Sz] = await Promise.all([fetch(base + 'pho.json').then(r => r.json()), lay('pho.dat'), lay('sang.dat'), this.dan ? 0 : (this.dan = new Dan(this), this.troi = new Troi(this), 0)]); this.J = J; this.B = null; const B = await mo(Bz, J.nen.pho, J.nen.np), S = await mo(Sz, J.nen.sang, J.nen.ns); this.B = B; const { w, h } = J.E, n = w * h * 4, EXTRA = 2, mk = (a, fill) => { const d = new Uint8Array(w * (h + EXTRA) * 4); d.set(a); for (let i = n; i < d.length; i += 4) { d[i] = fill[0]; d[i + 1] = fill[1]; d[i + 2] = fill[2]; d[i + 3] = fill[3]; } const t = new T.DataTexture(d, w, h + EXTRA, T.RGBAFormat, T.UnsignedByteType); t.needsUpdate = true; return t; };
    U.uLE.value = mk(new Uint8Array(S, 0, n), [74, 64, 52, 255]); U.uLD.value = mk(new Uint8Array(S, n, n), [128, 90, 160, 90]); U.uMax.value = J.E.max; this.offDen = w * h;
    const tl = new T.TextureLoader(), an = this.r.capabilities.getMaxAnisotropy(), cho = []; this.tx = {}; const tex = (f, srgb) => this.tx[f] ??= (() => { const t = tl.load(base + f); cho.push(new Promise((a, b) => { const k = setInterval(() => { if (t.image?.complete) { clearInterval(k); a(); } }, 30); })); t.wrapS = t.wrapT = T.RepeatWrapping; t.colorSpace = srgb ? T.SRGBColorSpace : T.NoColorSpace; t.anisotropy = Math.min(8, an); t.repeat.set(J.uvs, J.uvs); return t; })();
    J.lm.forEach((f, i) => { const t = tex(f, false); t.flipY = false; t.repeat.set(1, 1); t.wrapS = t.wrapT = T.ClampToEdgeWrapping; t.generateMipmaps = false; t.minFilter = T.LinearFilter; t.anisotropy = 1; U['uL' + i].value = t; }); this.tex = tex;
    await Promise.all([this.dan.tai(base, lay), this.troi.tai(base)]);
    const geo = {}; this.geo = geo; const mkgeo = this.mkgeo = n => geo[n] ??= (() => { const g = J.geo[n], b = new T.BufferGeometry(); b.setAttribute('position', new T.InterleavedBufferAttribute(new T.InterleavedBuffer(new Int16Array(B, g.p, g.nv * 4), 4), 3, 0, true)); b.setAttribute('normal', new T.InterleavedBufferAttribute(new T.InterleavedBuffer(new Int8Array(B, g.n, g.nv * 4), 4), 3, 0, true)); b.setAttribute('uv', new T.BufferAttribute(new Int16Array(B, g.u, g.nv * 2), 2, true)); if (g.l !== undefined) b.setAttribute('uvl', new T.BufferAttribute(new Uint16Array(B, g.l, g.nv * 2), 2, true)); b.setIndex(new T.BufferAttribute(g.w === 32 ? new Uint32Array(B, g.i, g.ni) : new Uint16Array(B, g.i, g.ni), 1)); g.g.forEach(([m, s, c], i) => b.addGroup(s, c, i)); return b; })();
    const M4 = new T.Matrix4(); this.N = 0;
    // pieces
    for (const p of J.pc) { const g = J.geo['#' + p.t], b = mkgeo('#' + p.t), road = p.t.startsWith('duong'); b.setAttribute('aOff', new T.InstancedBufferAttribute(new Float32Array([p.o]), 1)); const m = new T.InstancedMesh(b, g.g.map(([k]) => this.vl(k, !!p.lm, road)), 1); m.setMatrixAt(0, M4.makeScale(g.e, g.e, g.e).setPosition(...g.c)); m.frustumCulled = false; m.matrixAutoUpdate = false; m.name = p.t; this.goc.add(m); this.pc.push({ m, road, sau: p.t.endsWith('mai_sau'), box: new T.Box3(new T.Vector3(...g.b[0]), new T.Vector3(...g.b[1])), v: true }); this.N++; }
    // things: one shared drawing per kind
    const them = (n, k, mat, off, mau) => { const g = J.geo[n], b = chung(mkgeo(n)), cap = k + (mau ? 24 : 0), O = new T.InstancedBufferAttribute(new Float32Array(cap), 1); O.setUsage(T.DynamicDrawUsage); b.setAttribute('aOff', O); let C = null; if (mau) { C = new T.InstancedBufferAttribute(new Float32Array(cap * 3), 3); C.setUsage(T.DynamicDrawUsage); b.setAttribute('aMau', C); } const m = new T.InstancedMesh(b, g.g.map(([q]) => q === 'lua' ? this.lua(g) : this.vl(q, false, false)), cap); m.instanceMatrix.setUsage(T.DynamicDrawUsage); m.frustumCulled = false; m.matrixAutoUpdate = false; m.name = n; this.goc.add(m); const L = []; const S = M4.makeScale(g.e, g.e, g.e).clone(); const ctr = new T.Vector3((g.b[0][0] + g.b[1][0]) / 2, (g.b[0][1] + g.b[1][1]) / 2, (g.b[0][2] + g.b[1][2]) / 2), rad = new T.Vector3(...g.b[1]).sub(ctr).length(); for (let i = 0; i < k; i++) { const M = new T.Matrix4().fromArray(mat, i * 16), c = ctr.clone().applyMatrix4(M); L.push({ M, W: M.clone().multiply(S), S, c, r: rad * M.getMaxScaleOnAxis(), o: off ? off[i] : this.offDen, mau: mau ? [mau[i * 3], mau[i * 3 + 1], mau[i * 3 + 2]] : null, ph: i * 1.7 + c.x * 3 + c.z, v: false }); } const q = { m, L, O, C, den: !!mau }; if (mau) (this.loaiDen ??= {})[n] = { q, S, ctr, rad }; if (mau) { // the same lantern with about 1/8 of the triangles, for far away
        const gr = g.g.find(x => x[0] === 'lua'), ix = b.index.array, ps = b.attributes.position, H = new Map(); for (let i = gr[1]; i < gr[1] + gr[2]; i++) { const y = ps.getY(ix[i]), R = Math.hypot(ps.getX(ix[i]), ps.getZ(ix[i])), key = Math.round(y * 200); if (R > (H.get(key)?.[1] ?? 0)) H.set(key, [y, R]); } let V = [...H.values()].sort((a, c) => a[0] - c[0]); const to = V.reduce((a, c) => c[1] > a[1] ? c : a); V = V.filter((v, i) => i % 2 === 0 || i === V.length - 1 || v === to); const N = 10, P = [], uv = [], I = []; V.forEach(([y, R], r) => { for (let i = 0; i <= N; i++) { const a = i / N * 2 * Math.PI; P.push(Math.cos(a) * R * .985, y, Math.sin(a) * R * .985); uv.push(3 * i / N / 16, 0); if (r && i < N) { const k = r * (N + 1) + i; I.push(k, k + 1, k - N - 1, k + 1, k - N, k - N - 1); } } });
        const tua = [[.02, V[0][0]], [.03, g.b[0][1] / g.e]], z0 = P.length / 3; for (const [R, y] of tua) for (let i = 0; i <= 3; i++) { const a = i / 3 * 2 * Math.PI; P.push(Math.cos(a) * R, y, Math.sin(a) * R); uv.push(0, 0); } const I2 = []; for (let i = 0; i < 3; i++) I2.push(z0 + i, z0 + i + 1, z0 + 4 + i, z0 + i + 1, z0 + 5 + i, z0 + 4 + i);
        const t = new T.BufferGeometry(); t.setAttribute('position', new T.Float32BufferAttribute(P, 3)); t.setAttribute('uv', new T.Float32BufferAttribute(uv, 2)); t.setAttribute('normal', new T.Float32BufferAttribute(P, 3)); t.setIndex([...I, ...I2]); t.addGroup(0, I.length, 0); t.addGroup(I.length, I2.length, 1); const C2 = new T.InstancedBufferAttribute(new Float32Array(cap * 3), 3); C2.setUsage(T.DynamicDrawUsage); t.setAttribute('aMau', C2); const O2 = new T.InstancedBufferAttribute(new Float32Array(cap).fill(this.offDen), 1); t.setAttribute('aOff', O2); const m2 = new T.InstancedMesh(t, [m.material[g.g.indexOf(gr)], this.tuaXa ??= new T.MeshBasicMaterial({ color: 0x3a0503 })], cap); m2.instanceMatrix.setUsage(T.DynamicDrawUsage); m2.frustumCulled = false; m2.matrixAutoUpdate = false; m2.visible = false; this.goc.add(m2); q.xa = { m: m2, O: O2, C: C2 };
      } this.th.push(q); this.N += k; };
    for (const [n, q] of Object.entries(J.ins)) them(n, q.k, new Float32Array(B, q.m, q.k * 16), new Uint32Array(B, q.o, q.k), null);
    for (const [n, q] of Object.entries(J.den)) them(n, q.k, new Float32Array(B, q.m, q.k * 16), null, new Float32Array(B, q.c, q.k * 3));
    this.dem.tong = this.N; this.denDong = []; this.dd = J.dd.map(([x, y, z, n, c]) => { const d = this.themDen(n, c); d.mau0 = c; d.cot = true; d.M.makeScale(.8, .8, .8).setPosition(x, y, z); d.c.copy(d.ctr).applyMatrix4(d.M); d.r = d.rad * .8; d.an = false; d.x = x; d.z = z; return d; }); this.thap(); this.dan.dat(VAI()); this.congcu(); await Promise.all(cho); this.chupMoiTruong(); tien(1); return this;
  }
  vl(k, lm, road) { // material by name
    const key = k + (lm ? '|l' : '') + (road ? '|r' : ''); if (this.mats[key]) return this.mats[key]; const d = this.J.mat[k], o = { color: new T.Color(...d.c).multiplyScalar(1), roughness: d.r ?? 1, metalness: d.m ?? 0 }; const ph = k.startsWith('ph:');
    if (d.d) o.map = this.tex('tex/' + d.d, true); if (d.n) { o.normalMap = this.tex('tex/' + d.n, false); o.normalScale = new T.Vector2(1, 1).multiplyScalar(ph ? 1 : d.s || 1); } if (d.e) { o.emissive = d.d ? new T.Color(1, 1, 1) : new T.Color(...d.c); o.emissiveIntensity = d.e; if (d.d) o.emissiveMap = o.map; } if (d.a) { const a = this.tex('tex/' + d.a, false); o.roughnessMap = a; if (/_arm/.test(d.a)) { o.aoMap = a; o.metalnessMap = a; o.metalness = ph ? 1 : 0; } }
    const la = ph && /plant|fern|calathea/.test(k) && !/pot/.test(d.d || ''); if (la) { o.alphaTest = .45; o.side = T.DoubleSide; } if (DOI.has(k)) o.side = T.DoubleSide; const m = new T.MeshStandardMaterial(o); m.defines = { ...m.defines, ...(lm ? { LM: 1 } : {}), ...(road ? { ROAD: 1 } : {}) };
    m.envMap = null; m.onBeforeCompile = s => { Object.assign(s.uniforms, U); s.vertexShader = VP + s.vertexShader.replace('#include <fog_vertex>', '#include <fog_vertex>\n' + VB); s.fragmentShader = FP + s.fragmentShader.replace('#include <metalnessmap_fragment>', '#include <metalnessmap_fragment>\n' + WET).replace('#include <lights_fragment_maps>', FB); }; m.customProgramCacheKey = () => key.replace(/^[^|]*/, '') + (la ? 'a' : ''); return this.mats[key] = m;
  }
  lua(g) { return new T.ShaderMaterial({ side: T.DoubleSide, vertexShader: LUAV, fragmentShader: LUAF, uniforms: { map: { value: this.tx['tex/lua_d.webp'] ?? this.tex('tex/lua_d.webp', false) }, uSang: this.uS ??= { value: 1.9 }, uA: { value: (g.b[1][0] / (g.b[1][1] - .12 - g.b[0][1] - .30) * 2) ** 2 }, uH: { value: new T.Vector2((g.b[0][1] + .30) / g.e, (g.b[1][1] - .12 - g.b[0][1] - .30) / g.e) } } }); }
  chupMoiTruong() { // one picture of the surroundings, for shine on wood, brass and ceramics
    const P = this.troi, hien = v => { for (const m of this.goc.children) if (m !== P.m) m.visible = v; }, rt = new T.WebGLCubeRenderTarget(256, { type: T.HalfFloatType }), c = new T.CubeCamera(.1, 200, rt), pm = new T.PMREMGenerator(this.r), chup = () => { this.r.autoClear = true; c.update(this.r, this.sc); this.r.autoClear = false; return pm.fromCubemap(rt.texture).texture; }; c.position.set(0, 1.9, 4); this.sc.add(c); U.uReflOn.value = 0; hien(false); this.sc.environment = chup(); for (const p of this.pc) p.m.visible = true; for (const q of this.th) this.dien(q, () => true); this.sc.environment = chup(); this.sc.remove(c); U.uReflOn.value = 1; for (const m of [P.ch, P.di, P.ca, P.kh, P.q]) m.visible = true;
  }
  congcu() { // yellow camera cone + green player
    const ln = (pts, col, w) => { const g = new LineSegmentsGeometry(); g.setPositions(pts); const m = new LineMaterial({ color: col, linewidth: w, depthTest: false, transparent: true, toneMapped: false }); const l = new LineSegments2(g, m); l.frustumCulled = false; this.tool.add(l); return l; };
    this.nonl = ln(new Array(48).fill(0), new T.Color(1, .80, .05), 3.2); const P = [], R = .30, H = 1.7, N = 20, seg = (a, b) => P.push(...a, ...b); for (const y of [R, H - R]) for (let i = 0; i < N; i++) { const a = i / N * 2 * Math.PI, b = (i + 1) / N * 2 * Math.PI; seg([Math.cos(a) * R, y, Math.sin(a) * R], [Math.cos(b) * R, y, Math.sin(b) * R]); } for (let k = 0; k < 2; k++) for (const [y, s] of [[R, -1], [H - R, 1]]) for (let i = 0; i < 10; i++) { const a = i / 10 * Math.PI, b = (i + 1) / 10 * Math.PI, f = t => k ? [0, y + s * Math.sin(t) * R, Math.cos(t) * R] : [Math.cos(t) * R, y + s * Math.sin(t) * R, 0]; seg(f(a), f(b)); } for (const [x, z] of [[R, 0], [-R, 0], [0, R], [0, -R]]) seg([x, R, z], [x, H - R, z]); this.ng = ln(P, new T.Color(.12, 1, .35), 3.2);
    // faint ground plan of everything that exists
    const Q = []; for (const p of this.pc) if (/_vach$/.test(p.m.name)) { const a = p.box.min, b = p.box.max, y = .03; Q.push(a.x, y, a.z, b.x, y, a.z, b.x, y, a.z, b.x, y, b.z, b.x, y, b.z, a.x, y, b.z, a.x, y, b.z, a.x, y, a.z); } this.nen = ln(Q, new T.Color(.30, .42, .62), 1.4); this.nen.material.opacity = .55;
  }
  dien(q, f) { // fills the list of copies to draw; f says: false = skip, true = full shape, 2 = simple shape
    let k = 0, k2 = 0; const a = q.m.instanceMatrix.array, X = q.xa, a2 = X?.m.instanceMatrix.array; for (const x of q.L) { if (x.an) { x.v = false; continue; } const v = f(x); x.v = !!v; if (!v) continue; if (v === 2 && X) { x.W.toArray(a2, k2 * 16); X.C.array.set(x.mau, k2 * 3); k2++; continue; } x.W.toArray(a, k * 16); q.O.array[k] = x.o; if (q.C) q.C.array.set(x.mau, k * 3); k++; }
    for (const [m, n, C, O] of X ? [[q.m, k, q.C, q.O], [X.m, k2, X.C]] : [[q.m, k, q.C, q.O]]) { m.count = n; m.visible = n > 0; if (!n) continue; m.instanceMatrix.clearUpdateRanges(); m.instanceMatrix.addUpdateRange(0, n * 16); m.instanceMatrix.needsUpdate = true; if (O) O.needsUpdate = true; if (C) C.needsUpdate = true; } return k + k2;
  }
  gio() { // lanterns sway a little
    const R = new T.Matrix4(), e = new T.Euler(); for (const q of this.th) if (q.den) for (const x of q.L) { if (x.an || x.tay) continue; const t = this.t, w = .6 + .4 * Math.sin(t * .43633 + x.c.z * .2); e.set(.045 * Math.sin(t * 1.74533 + x.ph) * w, 0, .06 * Math.sin(t * 2.18166 + x.ph * 1.3) * w); x.W.copy(x.M).multiply(R.makeRotationFromEuler(e)).multiply(x.S); }
  }
  nhe(v) { // lighter shading for the lowest picture level
    if (this.nhe_ === v) return; this.nhe_ = v; this.dan.gon = v; for (const m of [...Object.values(this.mats), ...this.dan.nhom.map(q => q.lod[0].m.material)]) { if (v) m.defines.NHE = 1; else delete m.defines.NHE; m.needsUpdate = true; }
  }
  themDen(n, mau) { const { q, S, ctr, rad } = this.loaiDen[n], x = { M: new T.Matrix4(), W: new T.Matrix4(), S, c: new T.Vector3(), r: rad, rad, ctr, o: this.offDen, mau: [...mau], ph: this.denDong.length * 2.1, an: true, v: false }; q.L.push(x); this.denDong.push(x); return x; } // a lantern that can move, or be switched on
  datDen(x, M) { x.M.copy(M); x.W.multiplyMatrices(M, x.S); x.c.copy(x.ctr).applyMatrix4(M); x.r = x.rad * M.getMaxScaleOnAxis(); x.an = false; x.tay = true; }
  thap() { for (const d of this.dd) { const k = d.sang ? 1 : .22; d.mau = d.mau0.map(c => c * k); } } // lamp posts on or off
  loc(cam) { // keep only what is inside the camera's view
    cam.updateMatrixWorld(); const F = this.F ??= new T.Frustum(), P = new T.Matrix4().multiplyMatrices(cam.projectionMatrix, cam.matrixWorldInverse), s = new T.Sphere(); F.setFromProjectionMatrix(P); let n = 0; const all = this.o.cham, e = cam.position, k = 1 / Math.tan(cam.fov * Math.PI / 360), nho = this.o.nho ?? .0035, xa = this.o.xa ?? 1e9;
    n += this.dan.loc(F, e, k, nho, all, this.o.gan ?? 5, this.o.vua ?? 12) + this.troi.bay(this.t, F, all); this.dem.tong = this.N + this.denDong.length + this.dan.tong() + this.troi.N;
    for (const p of this.pc) { p.v = all || F.intersectsBox(p.box); p.m.visible = p.v && (all || !p.sau); if (p.v) n++; }
    for (const q of this.th) n += this.dien(q, x => { if (all) return true; s.center.copy(x.c); s.radius = x.r; const d = x.c.distanceTo(e); if (x.r * k / d < nho) return false; return F.intersectsSphere(s) && (d > xa ? 2 : true); }); this.dem.hien = all ? this.dem.tong : n;
  }
  ve(w, h, chia = true, ty = 1) { // w,h = canvas pixels; chia = split view; ty = inner scale
    const r = this.r, H1 = chia ? Math.round(h / 2) : h; if (this._w !== w || this._h !== h) { r.setPixelRatio(1); r.setSize(w, h, false); this._w = w; this._h = h; } this.gio(); U.uT.value = this.t; if (!this.dan.tu && !this.dan.da) this.dan.lam(this.t, 0, null); const Z = this.troi, an = (...L) => { for (const m of L) m.visible = false; }, qb = this.dan.qb;
    const W = Math.round(w * ty), H = Math.round(H1 * ty); this.cam.aspect = W / H; this.cam.updateProjectionMatrix(); this.loc(this.cam); r.info.reset();
    const rt = this.hau.rt('chinh', W, H, { samples: this.o.msaa, depthBuffer: true });
    if (this.o.guong) { const a = this.hau.rt('guong', W >> 1, H >> 1, { depthBuffer: true, generateMipmaps: true, minFilter: T.LinearMipmapLinearFilter, samples: 0 }); U.uRefl.value = null; this.goc.scale.y = -1; this.goc.updateMatrixWorld(true); U.uMir.value = -1; for (const p of this.pc) if (p.road) p.m.visible = false; const vb = qb.visible; an(qb, Z.q, Z.ca, Z.kh); r.setRenderTarget(a); r.clear(); r.render(this.sc, this.cam); this.goc.scale.y = 1; this.goc.updateMatrixWorld(true); U.uMir.value = 1; qb.visible = vb; Z.q.visible = Z.ca.visible = Z.kh.visible = true; for (const p of this.pc) p.m.visible = p.v && (this.o.cham || !p.sau); U.uRefl.value = a.texture; U.uReflOn.value = 1; } else U.uReflOn.value = 0;
    const c0 = r.info.render.calls, t0 = r.info.render.triangles; U.uRes.value.set(W, H); r.setRenderTarget(rt); r.clear(); r.render(this.sc, this.cam); this.dem.goi = r.info.render.calls - c0; this.dem.tri = r.info.render.triangles - t0;
    this.hau.chay(rt, W, H, 'a', [0, h - H1, w, H1], { tang: this.o.hoa, ex: this.ex ?? 1.5, bl: .085 * 6 / this.o.hoa, vg: .5, sd: (this.t * 60 % 97), gr: .02, sat: 1.28 });
    if (chia) { const H2 = h - H1, K = Math.round(H2 * ty), c = this.tren; c.aspect = W / K; c.updateProjectionMatrix(); c.updateMatrixWorld(); an(Z.m, Z.ca); U.uReflOn.value = 0; U.uThem.value = .30; for (const p of this.pc) p.m.visible = p.v || p.road; const r2 = this.hau.rt('tren', W, K, { samples: this.o.msaa, depthBuffer: true }); U.uRes.value.set(W, K); r.setRenderTarget(r2); r.setClearColor(0x05070c, 1); r.clear(); r.render(this.sc, c); this.veCone(); for (const l of this.tool.children) l.material.resolution.set(W, K), l.material.linewidth = l.material.lw0 ??= l.material.linewidth; r.render(this.tool, c); r.setClearColor(0, 1); Z.m.visible = Z.ca.visible = true; U.uThem.value = 0; for (const p of this.pc) p.m.visible = p.v; this.hau.chay(r2, W, K, 'b', [0, 0, w, H2], { tang: this.o.hoa, ex: (this.ex ?? 1.5) * 1.35, bl: .05 * 6 / this.o.hoa, vg: .2, gr: .012, sat: 1.2 }); }
  }
  veCone() { const c = this.cam, d = 7.5, h = Math.tan(c.fov * Math.PI / 360) * d, w = h * c.aspect, p = [[-w, h], [w, h], [w, -h], [-w, -h]].map(([x, y]) => new T.Vector3(x, y, -d).applyMatrix4(c.matrixWorld)), e = c.position, a = []; for (let i = 0; i < 4; i++) { const q = p[i], n = p[(i + 1) % 4]; a.push(e.x, e.y, e.z, q.x, q.y, q.z, q.x, q.y, q.z, n.x, n.y, n.z); } this.nonl.geometry.setPositions(a); this.ng.position.set(e.x, 0, e.z); }
  datTren(x, z, dz = 0) { const c = this.tren; c.position.set(x * .25 + 3.5, 27, z + 17 + dz); c.lookAt(x * .25, 0, z - 4 + dz); }
}
