// Alat tambahan kit helikopter -10, -11, -12 (tanpa aset). Tidak mengubah kit-alut-heli-alat.mjs.
export const DATA = {};
/** Bungkus pendaftar: pangkal batang dan peredam roda yang jatuh di luar badan utama ditarik masuk ke kulitnya, supaya tidak ada kaki mengambang. */
export const rapatKaki = aset => (kunci, data, opsi, buat) => aset(kunci, data, opsi, K => {
  let lam = null;
  const kulit = K.kulitUtama, roda = K.roda;
  const tarik = ([x, y, z]) => {
    if (!lam || y < lam.y0 || y > lam.y1) return [x, y, z];
    const [, zb, zt] = lam.di(y), z2 = Math.min(zt - .06, Math.max(zb + (x ? .12 : .06), z)), dalam = lam.x(y, z2) - .03;
    return [Math.sign(x) * Math.min(Math.abs(x), Math.max(.02, dalam)), y, z2];
  };
  K.kulitUtama = function (l, o) { lam = l; return kulit.call(this, l, o); };
  K.roda = function (nama, x, y, R, W, o = {}) {
    const batang = o.batang?.map(b => [...b.slice(0, -1), tarik(b.at(-1))]);
    return roda.call(this, nama, x, y, R, W, { ...o, ...(batang && { batang }), ...(o.peredam && { peredam: [o.peredam[0], tarik(o.peredam[1])] }) });
  };
  buat(K);
});
