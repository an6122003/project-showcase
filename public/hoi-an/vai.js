// who stands where, what they say, and what you can do with them. three.js metres, a = direction they face (0 = +z)
import * as T from 'three';
const P = Math.PI, H = P / 2, TRANG = [1, 1, 1], HONG = [1, .50, .58], XANH = [.50, .74, 1], VANG = [1, .84, .46], LA = [.62, .92, .70];
export const LAN = [-1.0, 1.05, -25, 21.5]; // everybody walks up the left side and comes back on the right
const GHE = [[-.55, .10], [.55, -.15], [0, -.62], [.05, .64]];
const ngoi = (c, b, i, o = {}) => { const x = b[0] + GHE[i][0], z = b[1] + GHE[i][1]; return { c, clip: 'ngoi', x, z, a: Math.atan2(b[0] - x, b[1] - z), ...o }; };
export const DI = [ // walkers: [who, place on the loop in metres, extra]
  ['aodai', 0, { clip: 'xe', vat: ['xe'], tint: TRANG }], ['F03', 0, { clip: 'ganh', vat: ['ganh'], non: 1 }], ['M01', 0], ['F08', 0], ['M09', 0], ['F05', 0], ['M11', 0], ['F01', 0], ['aodai', 0, { tint: HONG }], ['M08', 0], ['banhang', 0, { non: 1 }], ['F17', 0], ['M16', 0], ['aodai', 0, { tint: XANH }]];
export const PHA = [14.3, 68.68, 17.41, 25.89, 87.03, 93.62, 10.98, 98.89, 76.32, 89.21, 23.57, 78.42, 64.05, 20.39]; // filled in by tools/tim-pha.mjs
export const BAN = [[2.45, 8.6], [2.42, 10.7], [2.45, 16.4], [-2.55, -8.1], [-2.5, -10.1], [2.5, -15.6], [-2.5, -20.5]];
export function VAI() {
  const L = [];
  // sellers
  L.push({ c: 'aodai', id: 'den', clip: 'noi', x: 3.02, y: .15, z: 4.25, a: -H - .25, tint: HONG, ban: 'den', loi: ['Mua đèn đi bạn ơi!', 'Đèn này treo trước hiên đẹp lắm.'] },
    { c: 'banhang', id: 'hoa', clip: 'noi', x: -2.50, z: 3.72, a: H, non: 1, ban: 'hoa', loi: ['Hoa đăng nè con ơi!', 'Mua một bông thả sông cầu may.'] },
    { c: 'chuban', id: 'banh', clip: 'ban', x: 3.08, y: .15, z: -1.72, a: -H, ban: 'banh', loi: ['Bánh mì nóng giòn đây!', 'Thêm ớt không bạn?'] },
    { c: 'F03', id: 'mi', clip: 'nau', x: -3.08, y: .15, z: -6.3, a: H, non: 1, loi: ['Cao lầu nóng hổi nè!', 'Ngồi xuống ăn tô cho ấm bụng.'] },
    { c: 'chuban', id: 'mi2', clip: 'ban', x: 3.08, y: .15, z: 18.4, a: -H, tint: LA, loi: ['Ăn tô mì không bạn?'] },
    { c: 'aodai', id: 'nuoc', clip: 'noi', x: -3.08, y: .15, z: 12.0, a: H, non: 1, ban: 'ly', tint: VANG, loi: ['Nước thảo mộc mát lạnh nè!', 'Uống một ly đi bạn.'] },
    { c: 'F03', id: 'nuoc2', clip: 'moi', x: -3.08, y: .15, z: -17.9, a: H, non: 1, ban: 'ly', loi: ['Nước thảo mộc đây!'] },
    { c: 'aodai', id: 'den2', clip: 'noi', x: 3.06, y: .15, z: 13.5, a: -H, tint: XANH, ban: 'den', loi: ['Đèn lồng đủ màu nè!', 'Lấy cái màu vàng nha?'] },
    { c: 'chuban', id: 'banh2', clip: 'ban', x: 3.08, y: .15, z: -19.75, a: -H, tint: VANG, ban: 'banh', loi: ['Bánh mì đây!'] });
  // buying, talking, taking pictures
  const dung = (c, clip, x, z, a, o = {}) => L.push({ c, clip, x, z, a, ...o });
  dung('F05', 'dung', 1.52, -1.35, H, { loi: ['Cho mình một ổ bánh mì.'] }); dung('M16', 'noi', 1.72, 13.9, H + .1, { loi: ['Cái nào cũng đẹp, khó chọn ghê.'] }); dung('F01', 'noi', -1.66, 12.25, -H, { loi: ['Mát quá!'] });
  dung('F08', 'noi', 1.95, 5.55, .35, { loi: ['Tối nay phố đẹp quá!'] }); dung('M08', 'nghe', 2.02, 6.55, P - .1, { loi: ['Mình đi dạo thêm vòng nữa nha.'] }); dung('M01', 'chup', .15, -4.6, P, { vat: ['anh'], loi: ['Đứng yên nha, một, hai, ba!'] }); dung('F17', 'cuoi', .10, -7.0, 0, { loi: ['Chụp đẹp chưa?'] });
  dung('F17', 'dung', .05, 11.25, P, { id: 'ban', nhan: 1, loi: ['Đèn của bạn xinh ghê!'] }); dung('M16', 'chup', .1, 15.9, .1, { vat: ['anh'], loi: ['Trăng hôm nay tròn ghê.'] }); dung('F01', 'noi', -1.95, -1.2, .2); dung('M09', 'noi', -1.82, -.15, P + .2, { loi: ['Nhà này bông giấy đẹp quá.'] });
  dung('M11', 'cuoi', 1.9, -12.3, -.2); dung('F08', 'noi', 1.98, -11.3, P); dung('M01', 'chup', -1.7, -13.9, -H, { vat: ['anh'] }); dung('M08', 'nghe', -1.7, 17.3, -H + .3); dung('F05', 'chup', -1.9, 7.3, H + .5, { vat: ['anh'], loi: ['Góc này lên hình đẹp lắm.'] });
  // low tables
  L.push(ngoi('M09', BAN[0], 2), ngoi('F08', BAN[0], 1), ngoi('M11', BAN[1], 3), ngoi('F01', BAN[1], 2), ngoi('M08', BAN[2], 0), ngoi('F17', BAN[2], 3), ngoi('M01', BAN[2], 2), ngoi('F01', BAN[3], 0), ngoi('M11', BAN[3], 2), ngoi('M08', BAN[3], 3), ngoi('M09', BAN[4], 1), ngoi('F08', BAN[4], 3), ngoi('M01', BAN[5], 2), ngoi('F17', BAN[5], 0), ngoi('M11', BAN[6], 1), ngoi('F01', BAN[6], 3));
  for (const d of L) if (d.clip === 'ngoi') d.loi ??= ['Ngồi chơi với tụi mình nè!', 'Cao lầu ở đây ngon lắm.', 'Gió mát ghê.'];
  DI.forEach(([c, , o], i) => L.push({ c, clip: 'di', ov: LAN, s: PHA[i], v: .85, cat: 7.9, loi: o?.vat?.[0] === 'ganh' ? ['Trái cây tươi đây!'] : ['Chào bạn!', 'Phố đêm đẹp quá!', 'Cầu ở cuối đường kìa.'], ...o })); return L;
}
// things the player bumps into: [x, z, radius]
export const CAN = [[2.3, -1.55, .8], [2.3, -19.6, .8], [-1.98, 4.32, .42], [-1.92, 3.12, .42], [-2.5, 3.72, .4], [-2.45, -6.3, .75], [2.45, 18.4, .75], [-2.45, 12, .7], [-2.45, -17.9, .7], [2.5, 13.6, .7], ...BAN.map(b => [...b, .42])];
export const TEN = { den: 'Mua đèn lồng', hoa: 'Mua hoa đăng', banh: 'Mua bánh mì', ly: 'Mua nước thảo mộc' }, CAM_ON = { den: 'Đèn đẹp quá, cảm ơn bạn!', hoa: 'Hoa xinh quá, cảm ơn bạn!', banh: 'Ngon quá, cảm ơn bạn!', ly: 'Mát quá, cảm ơn bạn!' };
export class Tay { // what the player holds; also things that fly from hand to hand
  constructor(g) { this.g = g; this.mon = null; this.den = g.themDen('den_tron', [1, .58, .10]); this.bay = null; this.hien = true; g.dan.tay = (M, bo) => this.ve(M, bo); }
  cho() { const c = this.g.cam, t = this.g.t, y = -c.rotation.y, p = new T.Vector3(.43, -.20, -.95).applyMatrix4(c.matrixWorld); return p.add(new T.Vector3(.008 * Math.sin(t * 2.6), .008 * Math.sin(t * 5.236), 0)); }
  lay(mon, tu, t, mau) { this.mon = mon; if (mau) this.den.mau = [...mau]; this.bay = { tu, t, d: .55 }; }
  tang(d, t) { const m = this.mon; this.bay = { toi: d, t, d: .5, m }; }
  ve(M, bo) {
    const { g, den } = this, t = g.t, L = g.U.uDenC.value; den.an = true; L.set(0, 0, 0); if (!this.mon || !this.hien) return 0; const tay = this.cho(), p = tay.clone(); let s = 1, n = 1, sg = 1; const b = this.bay; if (b) { const u = Math.max(0, Math.min(1, (t - b.t) / b.d)), e = u * u * (3 - 2 * u), A = b.tu ?? tay, B = b.toi ? g.dan.diem(b.toi, 'Rh', [0, .22, .12]) : tay; p.lerpVectors(A, B, e); sg = b.toi ? 1 - e : e; p.y += .22 * Math.sin(u * P); if (b.toi) s = 1 + .35 * e; if (u >= 1) { if (b.toi) { this.mon = null; b.xong?.(); } this.bay = null; } }
    const a = g.cam.rotation.y, sw = .07 * Math.sin(t * 2.618), R = new T.Matrix4().makeRotationFromEuler(new T.Euler(sw, a, sw * .7, 'YXZ'));
    if (this.mon === 'den' || b?.m === 'den') { const k = .46 * s; g.datDen(den, M.copy(R).scale(new T.Vector3(k, k, k)).setPosition(p.x, p.y + .05, p.z)); g.U.uDen.value.copy(p); L.set(den.mau[0], den.mau[1], den.mau[2]).multiplyScalar(.34).addScalar(.05).multiplyScalar(sg); const c = new T.Matrix4().makeRotationFromEuler(new T.Euler(-.15, a + .5, 0, 'YXZ')); c.scale(new T.Vector3(1, 1.7, 1)); const h = new T.Vector3(0, .379, .102).applyMatrix4(c); g.dan.them('can_den', c.setPosition(p.x - h.x, p.y + .05 - h.y, p.z - h.z)); n = 2; }
    else g.dan.them({ hoa: 'sen_hong', banh: 'mot_banh', ly: 'mot_ly' }[this.mon ?? b.m], M.makeRotationY(a + .5).setPosition(p.x, p.y - .02, p.z)); return n;
  }
}
