import { Pho } from './pho.js'; import { Tay, CAN, TEN, CAM_ON } from './vai.js'; import * as T from 'three';
const $ = i => document.getElementById(i), c = $('c'), Q = new URLSearchParams(location.search), touch = matchMedia('(pointer:coarse)').matches;
const MUC = [{ t: 'Nhẹ', o: { msaa: 0, guong: false, hoa: 4, nho: .011, xa: 6, gan: 0, vua: 5 }, px: .8e6 }, { t: 'Vừa', o: { msaa: 2, guong: true, hoa: 5, nho: .005, xa: 12, gan: 3, vua: 9 }, px: 1.5e6 }, { t: 'Đẹp', o: { msaa: 4, guong: true, hoa: 6, nho: .0035, xa: 20, gan: 6, vua: 14 }, px: 3.2e6 }];
let muc = Q.has('muc') ? +Q.get('muc') : touch ? 1 : 2, chia = Q.get('chia') !== '0', tat = Q.get('tat') === '1', g; try { g = new Pho(c, { ...MUC[muc].o }); } catch (e) { $('vao').textContent = 'Trình duyệt này chưa chạy được WebGL 2'; throw e; }
const S = { x: 0, z: 10, a: 0, q: 2, vx: 0, vz: 0 }, K = {}; let chay = false, last = 0, khung = 0, tk = 0, fps = 0, cham = 0, tu = !Q.has('muc');
const dat = () => { Object.assign(g.o, MUC[muc].o); g.nhe(muc === 0); g.o.cham = tat; $('cl').textContent = 'Hình: ' + MUC[muc].t; $('chia').setAttribute('aria-pressed', chia); $('tat').setAttribute('aria-pressed', tat); $('tat').textContent = tat ? 'Bật tối ưu' : 'Tắt tối ưu'; for (const t of g.hau.kho.values()) t.dispose(); g.hau.kho.clear(); };
$('chia').onclick = () => { chia = !chia; dat(); }; $('tat').onclick = () => { tat = !tat; dat(); }; $('cl').onclick = () => { muc = (muc + 1) % 3; tu = false; dat(); };
addEventListener('keydown', e => { K[e.code] = 1; if (/Arrow|Space/.test(e.code)) e.preventDefault(); }); addEventListener('keyup', e => K[e.code] = 0); addEventListener('blur', () => { for (const k in K) K[k] = 0; });
const nhin = (dx, dy, k) => { S.a += dx * k; S.q = Math.max(-84, Math.min(84, S.q - dy * k)); };
c.addEventListener('click', () => { if (!touch && chay) c.requestPointerLock?.()?.catch?.(() => { }); }); addEventListener('mousemove', e => { if (document.pointerLockElement === c) nhin(e.movementX, e.movementY, .11); });
const P = new Map(); c.addEventListener('pointerdown', e => { if (e.pointerType !== 'mouse') P.set(e.pointerId, [e.clientX, e.clientY]); }); addEventListener('pointermove', e => { const p = P.get(e.pointerId); if (p) { nhin(e.clientX - p[0], e.clientY - p[1], .28); p[0] = e.clientX; p[1] = e.clientY; } }); for (const k of ['pointerup', 'pointercancel']) addEventListener(k, e => P.delete(e.pointerId));
let J = [0, 0], jid = null; const can = $('can'), nub = can.firstChild, jm = e => { const r = can.getBoundingClientRect(); let x = (e.clientX - r.left - 62) / 50, y = (e.clientY - r.top - 62) / 50; const l = Math.hypot(x, y); if (l > 1) { x /= l; y /= l; } J = [x, y]; nub.style.transform = `translate(${x * 40}px,${y * 40}px)`; }; can.addEventListener('pointerdown', e => { jid = e.pointerId; can.setPointerCapture(jid); jm(e); e.stopPropagation(); }); can.addEventListener('pointermove', e => { if (e.pointerId === jid) jm(e); }); for (const k of ['pointerup', 'pointercancel']) can.addEventListener(k, () => { jid = null; J = [0, 0]; nub.style.transform = ''; });
// ---- people and things you can talk to, buy from, light up
let tay, gan = null, noi = null, thap = 0, xem = {}; const V3 = new T.Vector3(), nut = $('lam'), bg = $('bong'), tin = $('tin'); let hetTin = 0;
const bao = (s, d = 3.2) => { tin.textContent = s; tin.hidden = false; hetTin = g.t + d; };
const noiChuyen = (d, s, clip, dur = 2.8) => { const c = d.g.clip; d.aim = Math.atan2(S.x - d.x, S.z - d.z); d.act = [clip && c[clip] ? clip : ['vay', 'noi', 'dung', 'ngoi'].find(k => c[k]), g.t, dur]; noi = { d, s, t: g.t + dur }; };
function tim() { // what is in front of the player right now
  const a = S.a * Math.PI / 180, fx = Math.sin(a), fz = -Math.cos(a); let b = null, m = 1e9; const thu = (o, x, z, r) => { const dx = x - S.x, dz = z - S.z, D = Math.hypot(dx, dz); if (D > r || D < .05) return; const c = (dx * fx + dz * fz) / D; if (c < .62) return; const k = D + (1 - c) * 3; if (k < m) { m = k; b = o; } };
  for (const d of g.dan.ds) { const ban = d.ban && !tay.mon, tang = tay.mon && !d.ban && !d.co; if (ban) thu({ d, k: 'mua', s: TEN[d.ban] }, d.x, d.z, 3.1); else if (tang) thu({ d, k: 'tang', s: { den: 'Tặng đèn lồng', hoa: 'Tặng hoa đăng', banh: 'Mời bánh mì', ly: 'Mời nước' }[tay.mon] }, d.x, d.z, 2.3); else if (d.loi) thu({ d, k: 'noi', s: 'Nói chuyện' }, d.x, d.z, d.ban ? 3.1 : 2.2); }
  for (const d of g.dd) if (!d.sang) thu({ d, k: 'thap', s: 'Thắp đèn' }, d.x, d.z, 2.5); return b;
}
function lam() {
  if (!gan) return; const { d, k } = gan; if (k === 'thap') { d.sang = true; g.thap(); thap++; bao(thap < 8 ? `Đã thắp ${thap}/8 đèn đường` : 'Cả phố lên đèn rồi!', thap < 8 ? 2.4 : 5); }
  else if (k === 'mua') { const mau = [[1, .58, .10], [1, .12, .05], [.95, .20, .42], [.12, .42, 1], [.30, .85, .30]][(xem.den = (xem.den ?? -1) + 1) % 5]; tay.lay(d.ban, g.dan.diem(d, d.g.J.Rh !== undefined ? 'Rh' : 'head'), g.t, d.ban === 'den' ? mau : null); noiChuyen(d, 'Cảm ơn bạn nha!', 'vay', 2.2); bao({ den: 'Bạn cầm đèn lồng. Tặng cho ai đó nhé!', hoa: 'Bạn cầm hoa đăng.', banh: 'Bạn cầm ổ bánh mì nóng. Mời ai đó nhé!', ly: 'Bạn cầm ly nước thảo mộc. Mời ai đó nhé!' }[d.ban]); }
  else if (k === 'tang') { const m = tay.mon; tay.tang(d, g.t); const c = [...tay.den.mau]; tay.bay.xong = () => { d.co = true; if (m === 'den') { d.den = g.themDen('den_tron', c); } else d.vat.push(m === 'banh' ? 'banh' : m === 'ly' ? 'ly' : 'hoa'); }; noiChuyen(d, CAM_ON[m], 'vay', 3); }
  else { const i = xem[d.i] = (xem[d.i] ?? -1) + 1; noiChuyen(d, d.loi[i % d.loi.length], d.ban || d.clip === 'ngoi' ? 'noi' : i % 2 ? 'noi' : 'vay'); }
  gan = null; nut.hidden = true;
}
nut.onclick = e => { e.stopPropagation(); lam(); }; addEventListener('keydown', e => { if (e.code === 'KeyE' && !e.repeat) lam(); });
function giaoDien(W, H) { // button, speech bubble, message
  const q = tim(), s = q ? (touch ? '' : 'E  ') + q.s : ''; gan = q; if (nut.hidden === !!q) nut.hidden = !q; if (q && nut.textContent !== s) nut.textContent = s;
  if (noi && g.t > noi.t) noi = null; let hien = false; if (noi) { const d = noi.d; V3.set(d.x, d.y + (d.clip === 'ngoi' || d.c === 'banhang' ? 1.5 : 1.95) * d.h, d.z).project(g.cam); if (V3.z < 1 && Math.abs(V3.x) < 1.15) { hien = true; const w = bg.offsetWidth / 2 + 8; bg.textContent = noi.s; bg.style.transform = `translate(${Math.max(w, Math.min(W - w, (V3.x * .5 + .5) * W))}px,${Math.max(70, (.5 - V3.y * .5) * H)}px) translate(-50%,-100%)`; } } if (bg.hidden === hien) bg.hidden = !hien; if (!tin.hidden && g.t > hetTin) tin.hidden = true;
}
function va() { // do not walk through people and stalls
  const day = (x, z, r) => { const dx = S.x - x, dz = S.z - z, D = Math.hypot(dx, dz); if (D < r && D > 1e-4) { S.x = x + dx / D * r; S.z = z + dz / D * r; } }; for (const c of CAN) day(c[0], c[1], c[2] + .25); for (const d of g.dan.ds) if (d.y === 0) day(d.x, d.z, d.vat[0] === 'xe' ? .8 : .52);
}
function buoc(dt) {
  const f = (K.KeyW || K.ArrowUp ? 1 : 0) - (K.KeyS || K.ArrowDown ? 1 : 0) - J[1], r = (K.KeyD || K.ArrowRight ? 1 : 0) - (K.KeyA || K.ArrowLeft ? 1 : 0) + J[0], l = Math.max(1, Math.hypot(f, r)), a = S.a * Math.PI / 180, v = K.ShiftLeft ? 4.6 : 2.3, tx = (Math.sin(a) * f + Math.cos(a) * r) / l * v, tz = (-Math.cos(a) * f + Math.sin(a) * r) / l * v, k = 1 - Math.exp(-9 * dt); S.vx += (tx - S.vx) * k; S.vz += (tz - S.vz) * k;
  S.x += S.vx * dt; S.z = Math.max(-38, Math.min(26, S.z + S.vz * dt)); const lim = S.z < -29 && S.z > -37 ? 1.3 : 2.75; va(); S.x = Math.max(-lim, Math.min(lim, S.x));
}
function ve(now) {
  if (chay) requestAnimationFrame(ve); const dt = Math.min(.05, (now - last) / 1000 || .016); last = now; g.t += dt; buoc(dt); g.dan.lam(g.t, dt, S); const sp = Math.hypot(S.vx, S.vz); g.cam.position.set(S.x, 1.64 + .02 * Math.sin(g.t * 7.5) * Math.min(1, sp / 2), S.z); g.cam.rotation.set(S.q * Math.PI / 180, -S.a * Math.PI / 180, 0);
  const W = innerWidth, H = innerHeight, d = Math.min(devicePixelRatio || 1, Math.sqrt(MUC[muc].px / (W * H))), w = Math.max(2, Math.round(W * d)), h = Math.max(2, Math.round(H * d)) & ~1; g.cam.fov = W / (chia ? H / 2 : H) < 1 ? 78 : 64; g.datTren(S.x, S.z); g.cam.updateMatrixWorld(); g.ve(w, h, chia, 1); giaoDien(W, chia ? H / 2 : H);
  khung++; if (now - tk > 500) { fps = khung * 1000 / (now - tk); khung = 0; tk = now; const D = g.dem; $('so').innerHTML = `<b>${Math.round(fps)}</b> hình/giây<br>Đang vẽ <b>${D.hien.toLocaleString('vi')}</b> / ${D.tong.toLocaleString('vi')} món`; if (tu && !tat && document.visibilityState === 'visible') { cham = fps < 27 ? cham + 1 : 0; if (cham > 5 && muc > 0) { muc--; cham = 0; dat(); } } }
}
window.g = g; window.S = S;
g.tai('./data/', p => { $('vao').textContent = `Đang tải ${Math.round(p * 100)}%`; }).then(() => { g.dan.tu = true; g.dan.ds.forEach((d, i) => d.i = i); tay = new Tay(g); window.tay = tay; $('vao').disabled = false; $('vao').textContent = 'Vào phố'; window.ready = true; dat(); if (Q.has('tudong')) $('vao').click(); }).catch(e => { console.error(e); $('vao').textContent = 'Không tải được, bạn thử mở lại trang nhé'; });
$('vao').onclick = () => { $('mo').remove(); $('so').hidden = $('nut').hidden = false; document.body.classList.add('choi'); chay = true; last = tk = performance.now(); requestAnimationFrame(ve); c.focus(); };
