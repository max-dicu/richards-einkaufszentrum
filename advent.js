'use strict';
// Adventskalender für Richards Einkaufszentrum: Münzen, exklusive Filial-Skins (Weihnachtsdeko, verkleideter Filialleiter),
// Code-Skins (Taschenlampen und Filter) und ein Shop. Münzen gibt es zusätzlich am Ende jeder Schicht (Punkte / 25).
(function () {
  const R = window.RICH; if (!R || !window.Advent) return;
  const T = R.THREE, ls = { get(k) { try { return localStorage.getItem(k); } catch (e) { return null; } }, set(k, v) { try { localStorage.setItem(k, v); } catch (e) {} } };
  let coins = +ls.get('richard-coins') || 0;
  let owned = []; try { owned = JSON.parse(ls.get('richard-skins') || '[]'); } catch (e) { owned = []; }
  let eqId = ls.get('richard-skin') || '';
  const saveAll = () => { ls.set('richard-coins', String(coins)); ls.set('richard-skins', JSON.stringify(owned)); ls.set('richard-skin', eqId); };

  // ---------- Bausteine ----------
  const made = []; const ticks = []; const undo = [];
  const keep = o => { made.push(o); return o; };
  const box = (par, w, h, d, mat, x, y, z) => { const m = new T.Mesh(R.geoBox, mat); m.scale.set(w, h, d); m.position.set(x, y, z); par.add(m); return keep(m); };
  const PARTS = {
    lights() { const cols = [0xff3030, 0x30ff60, 0xffd030, 0x3090ff, 0xff60d0]; const groups = [new T.Group(), new T.Group()];
      groups.forEach(g => keep(g) && R.scene.add(g));
      const mats = cols.map(c => R.basic({ color: c }));
      let i = 0; for (const x of R.ROWX) for (let z = R.ROWZ0; z <= R.ROWZ1; z += 0.9) for (const s of [-1, 1]) { const m = new T.Mesh(R.geoBox, mats[i % 5]); m.scale.set(0.07, 0.09, 0.07); m.position.set(x + s * 0.72, 2.58 - Math.abs(Math.sin(z * 1.7)) * 0.12, z); groups[i % 2].add(m); i++; }
      let t0 = 0; ticks.push((dt) => { t0 += dt; const on = Math.floor(t0 * 1.6) % 2; groups[0].visible = !!on || !R.S.power; groups[1].visible = !on || !R.S.power; if (!R.S.power) { groups[0].visible = groups[1].visible = Math.random() < 0.05; } }); },
    tree() { const g = keep(new T.Group()); g.position.set(14, 0, 17); R.scene.add(g); const green = R.lam({ color: 0x1a5a2a }), green2 = R.lam({ color: 0x14481f });
      box(g, 0.3, 0.6, 0.3, R.lam({ color: 0x4a2a12 }), 0, 0.3, 0);
      for (let k = 0; k < 4; k++) { const c = new T.Mesh(new T.ConeGeometry(1.5 - k * 0.32, 1.2, 7), k % 2 ? green : green2); c.position.y = 1.1 + k * 0.75; g.add(c); keep(c); }
      const bm = [0xd01a1a, 0xffd030, 0x3a7aff, 0xffffff].map(c => R.basic({ color: c }));
      for (let i = 0; i < 26; i++) { const k = i % 4, a = i * 2.4, r = 1.3 - (i / 26) * 1.1; const b = new T.Mesh(R.geoBox, bm[k]); b.scale.setScalar(0.13); b.position.set(Math.cos(a) * r, 0.8 + (i / 26) * 2.9, Math.sin(a) * r); g.add(b); }
      const st = new T.Mesh(new T.OctahedronGeometry(0.28), R.basic({ color: 0xffe060 })); st.position.y = 4.15; g.add(st);
      ticks.push((dt, t) => { st.rotation.y = t * 1.5; st.scale.setScalar(1 + Math.sin(t * 4) * 0.12); });
      for (let i = 0; i < 6; i++) { const gc = [0xa01818, 0x1f6a32, 0x2a4aa0, 0x6a2aa0][i % 4]; const b = box(g, 0.5 + (i % 3) * 0.15, 0.4 + (i % 2) * 0.2, 0.5, R.lam({ color: gc }), Math.cos(i) * 1.6, 0.22, Math.sin(i) * 1.6); b.rotation.y = i; } },
    snow() { const N = 1600, pos = new Float32Array(N * 3); for (let i = 0; i < N; i++) { pos[i * 3] = Math.random() * 60 - 30; pos[i * 3 + 1] = Math.random() * 4.1; pos[i * 3 + 2] = Math.random() * 44 - 24; }
      const geo = new T.BufferGeometry(); geo.setAttribute('position', new T.BufferAttribute(pos, 3));
      const p = keep(new T.Points(geo, new T.PointsMaterial({ color: 0xeef6ff, size: 0.06, fog: true }))); R.scene.add(p);
      const old = R.scene.fog.color.getHex(); R.scene.fog.color.setHex(0x0a1018); R.scene.background = R.scene.fog.color; undo.push(() => { R.scene.fog.color.setHex(old); R.scene.background = R.scene.fog.color; });
      ticks.push((dt, t) => { for (let i = 0; i < N; i++) { let y = pos[i * 3 + 1] - dt * (0.4 + (i % 7) * 0.08); if (y < 0) y = 4.1; pos[i * 3 + 1] = y; pos[i * 3] += Math.sin(t + i) * dt * 0.1; } geo.attributes.position.needsUpdate = true; }); },
    gifts() { let im = null; R.scene.traverse(o => { if (o.isInstancedMesh && !im) im = o; }); if (!im || !im.instanceColor) return; const orig = im.instanceColor.array.slice(); const c = new T.Color(); const pal = [0xc01818, 0x1f8a3a, 0xd8b020, 0xeeeeee, 0x2a4aa0];
      for (let i = 0; i < im.count; i++) { c.setHex(pal[(i * 7) % 5]).multiplyScalar(0.8); im.setColorAt(i, c); } im.instanceColor.needsUpdate = true; undo.push(() => { im.instanceColor.array.set(orig); im.instanceColor.needsUpdate = true; }); },
    candy() { const red = R.lam({ color: 0xd01a1a }), white = R.lam({ color: 0xf4f4f4 }); for (const x of R.ROWX) for (const z of [R.ROWZ0 - 0.5, R.ROWZ1 + 0.5]) { const g = keep(new T.Group()); g.position.set(x + 0.9, 0, z); R.scene.add(g); for (let k = 0; k < 10; k++) box(g, 0.12, 0.2, 0.12, k % 2 ? red : white, 0, 0.1 + k * 0.2, 0); for (let k = 0; k < 4; k++) box(g, 0.12, 0.12, 0.12, k % 2 ? red : white, -0.1 - k * 0.1 + (k > 2 ? 0.05 : 0), 2.1 + Math.sin(k * 0.9) * 0.15, 0); } },
    santaMG() { const h = R.MG.head; const red = R.lam({ color: 0xc01010 }), wh = R.lam({ color: 0xf2f2f2 });
      box(h, 0.47, 0.1, 0.45, wh, 0, 0.62, 0); const c1 = keep(new T.Mesh(new T.ConeGeometry(0.22, 0.5, 6), red)); c1.position.set(0.05, 0.9, -0.03); c1.rotation.z = -0.35; h.add(c1);
      box(h, 0.12, 0.12, 0.12, wh, 0.2, 1.12, -0.05); box(h, 0.4, 0.3, 0.08, wh, 0, -0.02, 0.22); box(h, 0.3, 0.16, 0.08, wh, 0, -0.2, 0.21); },
    krampusMG() { const h = R.MG.head; const dark = R.lam({ color: 0x1a0c08 }), bone = R.lam({ color: 0xc8b89a });
      for (const s of [-1, 1]) { let x = s * 0.15, y = 0.58, rz = -s * 0.4; for (let k = 0; k < 5; k++) { const sc = 0.11 - k * 0.018; const c = keep(new T.Mesh(new T.ConeGeometry(sc, 0.22, 5), k === 4 ? bone : dark)); c.position.set(x, y, -0.02); c.rotation.z = rz; h.add(c); x += Math.sin(-rz) * 0.17; y += Math.cos(rz) * 0.17; rz -= s * 0.35; } }
      const eye = R.basic({ color: 0xff1a00, fog: false }); box(h, 0.08, 0.05, 0.02, eye, -0.1, 0.37, 0.215); box(h, 0.08, 0.05, 0.02, eye, 0.1, 0.37, 0.215);
      for (let i = 0; i < 8; i++) { const a = i / 8 * Math.PI * 2; box(R.MG.g, 0.1, 0.35, 0.1, dark, Math.cos(a) * 0.32, 2.4, Math.sin(a) * 0.2); } },
    flash(col, mul) { const sp = R.spot, oc = sp.color.getHex(); sp.color.setHex(col); ticks.push(() => { sp.intensity *= mul || 1; }); undo.push(() => sp.color.setHex(oc)); },
    rainbow() { const sp = R.spot, oc = sp.color.getHex(); ticks.push((dt, t) => sp.color.setHSL((t * 0.15) % 1, 0.9, 0.6)); undo.push(() => sp.color.setHex(oc)); },
    wide() { const sp = R.spot, oa = sp.angle, od = sp.distance; sp.angle = 0.62; sp.distance = 26; ticks.push(() => { sp.intensity *= 1.25; }); undo.push(() => { sp.angle = oa; sp.distance = od; }); },
    css(f) { const c = R.canvas, o = c.style.filter; c.style.filter = f; undo.push(() => { c.style.filter = o; }); }
  };
  const SK = {
    lichter: { name: 'Lichterketten-Filiale', icon: '💡', parts: [['lights']] },
    baum: { name: 'Weihnachtsbaum an der Kasse', icon: '🎄', parts: [['tree']] },
    schnee: { name: 'Schneesturm im Laden', icon: '❄️', parts: [['snow']] },
    geschenke: { name: 'Geschenkpapier-Regale', icon: '🎁', parts: [['gifts']] },
    zuckerstange: { name: 'Zuckerstangen-Gänge', icon: '🍬', parts: [['candy'], ['flash', 0xffb0c8, 1]] },
    santa: { name: 'Filialleiter als Weihnachtsmann', icon: '🎅', parts: [['santaMG']] },
    krampus: { name: 'Krampus-Filialleiter', icon: '👹', parts: [['krampusMG'], ['flash', 0xff6a50, 1]] },
    heiligabend: { name: 'Heiligabend in der Hölle', icon: '🌟', parts: [['lights'], ['tree'], ['snow'], ['gifts'], ['candy'], ['santaMG'], ['flash', 0xffd890, 1.15]] },
    rotlicht: { name: 'Rote Taschenlampe', icon: '🔴', parts: [['flash', 0xff3020, 1.1]] },
    vhs: { name: 'VHS-Kassette', icon: '📼', parts: [['css', 'saturate(1.7) hue-rotate(-18deg) contrast(1.12)']] },
    nachtsicht: { name: 'Nachtsichtgerät', icon: '🟢', parts: [['css', 'grayscale(1) sepia(1) hue-rotate(65deg) saturate(3.5) brightness(1.35)'], ['flash', 0xffffff, 1.3]] },
    blutmond: { name: 'Blutmond-Filter', icon: '🩸', parts: [['css', 'sepia(1) hue-rotate(-45deg) saturate(3) brightness(.95)']] },
    regenbogen: { name: 'Regenbogen-Taschenlampe', icon: '🌈', parts: [['rainbow']] },
    blaulampe: { name: 'Blaue Taschenlampe', icon: '🔵', parts: [['flash', 0x80b0ff, 1]] },
    gruenlampe: { name: 'Grüne Taschenlampe', icon: '🟩', parts: [['flash', 0x80ff9a, 1]] },
    sepia: { name: 'Alter Film (Sepia)', icon: '🟤', parts: [['css', 'sepia(.85) contrast(1.15)']] },
    stark: { name: 'Profi-Taschenlampe', icon: '🔦', parts: [['wide']] }
  };
  function clear() { while (made.length) { const m = made.pop(); if (m.parent) m.parent.remove(m); } ticks.length = 0; while (undo.length) undo.pop()(); }
  function apply() { clear(); const s = SK[eqId]; if (!s) return; for (const [p, ...a] of s.parts) try { PARTS[p](...a); } catch (e) { /* Teil optional */ } }
  window.richSkinTick = (dt, t) => { for (const f of ticks) f(dt, t); };
  apply();

  const CODES = {'kybixa':'rotlicht', '1paidl8':'vhs', 'nng53k':'nachtsicht', '1t748ea':'blutmond', 'er9p05':'regenbogen'};
  function h(s) { let x = 5381; for (const ch of s) x = ((x * 33) ^ ch.charCodeAt(0)) >>> 0; return x.toString(36); }
  const ex = (id, desc) => ({ t: 'skin', kind: 'exklusiv', id, icon: SK[id].icon, name: SK[id].name, desc });
  const cd = (id, desc) => ({ t: 'skin', kind: 'code', id, icon: SK[id].icon, name: SK[id].name, desc: desc || 'Ein Code-Skin – sonst nur mit Geheimcode an der Kasse erhältlich.' });
  const REW = [
    { t: 'coins', n: 20 }, { t: 'coins', n: 30 }, { t: 'coins', n: 40 }, { t: 'coins', n: 50 }, { t: 'coins', n: 60 },
    { t: 'coins', n: 100, icon: '💰', desc: 'Der Nikolaus hat dir Münzen in den Spind gelegt. Sie sind warm.' },
    ex('lichter', 'Bunte Lichterketten über allen Regalen. Bei Stromausfall flackern sie … von selbst.'),
    cd('rotlicht'), { t: 'coins', n: 80 },
    ex('baum', 'Ein riesiger Weihnachtsbaum mit Geschenken an der Kassenzone. Der Stern dreht sich. Immer.'),
    cd('vhs'),
    ex('schnee', 'Es schneit im Laden. Kalter blauer Nebel zwischen den Regalen.'),
    { t: 'coins', n: 100 },
    ex('geschenke', 'Alle Produkte in Geschenkpapier. Was drin ist, willst du nicht wissen.'),
    cd('nachtsicht'),
    ex('zuckerstange', 'Riesige Zuckerstangen an jedem Gang und rosa Licht.'),
    { t: 'coins', n: 120 },
    cd('blutmond'),
    ex('santa', 'Der Filialleiter trägt Mütze und Rauschebart. Er lächelt trotzdem.'),
    { t: 'coins', n: 150, icon: '💰' },
    cd('regenbogen'),
    ex('krampus', 'Hörner, glühende Augen, Fell – der Filialleiter als Krampus.'),
    { t: 'coins', n: 200, icon: '💰' },
    ex('heiligabend', 'Das Hauptgeschenk: Lichterketten, Baum, Schnee, Geschenke, Zuckerstangen, goldenes Licht – und ein Weihnachtsmann, der dich jagt.')
  ];
  const SHOP = [['blaulampe', 100], ['gruenlampe', 100], ['sepia', 150], ['stark', 250]].map(([id, price]) => ({ id, name: SK[id].name, icon: SK[id].icon, price }));
  const grant = id => { if (!owned.includes(id)) owned.push(id); saveAll(); };
  const equip = id => { eqId = id; saveAll(); apply(); };
  window.richEquip = equip;
  // Münzen fürs Spielen
  let lastEarn = 0;
  window.richOnEnd = (score) => { lastEarn = Math.floor((score || 0) / 25); if (lastEarn > 0) { coins += lastEarn; saveAll(); } };
  const dStat = document.getElementById('dStat');
  if (dStat) new MutationObserver(() => { if (lastEarn > 0 && !dStat.querySelector('.coinE')) { const s = document.createElement('div'); s.className = 'coinE'; s.style.cssText = 'color:#ffd23a;margin-top:6px'; s.textContent = '🪙 +' + lastEarn + ' Münzen (jetzt ' + coins + ')'; dStat.appendChild(s); } }).observe(dStat, { childList: true });

  function bgFx(g, t, W, H) {
    const fl = Math.random() < 0.04 ? 0.1 : 1; g.fillStyle = `rgba(220,255,200,${0.05 * fl})`; for (let i = 0; i < 5; i++) g.fillRect(W * (0.1 + i * 0.2) - 40, 6, 80, 6);
    const x = W * 0.5 + Math.sin(t * 0.3) * W * 0.3, y = H - 10; g.fillStyle = 'rgba(0,0,0,.8)'; g.fillRect(x - 6, y - 150, 12, 120); g.fillRect(x - 2, y - 30, 4, 30); g.fillStyle = '#d6cfbd'; g.fillRect(x - 9, y - 172, 18, 22); g.fillStyle = '#000'; g.fillRect(x - 6, y - 166, 4, 5); g.fillRect(x + 2, y - 166, 4, 5); g.fillStyle = '#c01010'; g.beginPath(); g.moveTo(x - 11, y - 172); g.lineTo(x + 11, y - 172); g.lineTo(x + 14, y - 195); g.fill(); g.fillStyle = '#fff'; g.fillRect(x - 12, y - 174, 24, 4);
  }
  const A = Advent.create({
    key: 'richard', title: 'RICHARDS ADVENT', coinName: 'Münzen', coinIcon: '🪙',
    fontUrl: 'https://fonts.googleapis.com/css2?family=Special+Elite&family=VT323&display=swap',
    theme: { style: 'ps2', particles: 'ps2', music: 'horror', bg: 'radial-gradient(ellipse at 50% 20%,#2a2a18,#0c0c08 60%,#030302)', bgSolid: '#0c0c08', text: '#e8e0c0', acc: '#d8c890', acc2: '#b01818', door: 'linear-gradient(170deg,#6a6650,#3a3828)', door2: 'linear-gradient(170deg,#58604a,#2e3424)', inside: 'radial-gradient(circle,#3a0a0a,#080404)', num: '#e8dcb0', font: 'VT323,monospace', tfont: '"Special Elite",serif', nfont: '"Special Elite",serif', rad: '4px', card: 'linear-gradient(170deg,#1a1a10,#060604)', ray: 'rgba(200,190,120,.3)', deco: ['🛒', '🕯️', '🧾'], burst: ['#d8c890', '#b01818', '#ffffff', '#6a8a4a'], amount: 70, bgFx },
    rewards: REW, shop: SHOP, shopTitle: '🛒 Mitarbeiter-Shop (für deine Münzen)',
    waitText: 'Die Spinde sind noch verschlossen. Am 1. Dezember, 22:00 Uhr … ach, ab Mitternacht.',
    getCoins: () => coins, addCoins: n => { coins += n; saveAll(); }, grant, equip, equipped: () => eqId, owns: id => owned.includes(id),
    buy: id => { const it = SHOP.find(s => s.id === id); if (!it || coins < it.price) return false; coins -= it.price; grant(id); return true; },
    redeem: code => { const id = CODES[h(code)]; if (!id) return null; if (owned.includes(id)) return 'have'; grant(id); return cd(id, 'Code akzeptiert. Die Kasse piept zufrieden.'); },
    ownedList: () => [{ id: '', icon: '🏚️', name: 'Normal' }].concat(owned.filter(id => SK[id]).map(id => ({ id, icon: SK[id].icon, name: SK[id].name }))),
    invTitle: '🧾 Deine Filial-Skins', equipText: ' ist jetzt aktiv!', invNote: 'Antippen zum Aktivieren. Münzen gibt es auch am Ende jeder Schicht (Punkte ÷ 25).'
  });
  const menu = document.getElementById('modes');
  if (menu) { const b = A.button('🎄 ADVENTSKALENDER', 'mode'); b.style.cssText = 'grid-column:1/-1;text-align:center;font-size:30px;color:#ffe0a0;border-color:#b01818;background:linear-gradient(90deg,rgba(80,10,10,.9),rgba(20,40,20,.9))'; const mo = new MutationObserver(() => { if (!b.isConnected) menu.prepend(b); }); mo.observe(menu, { childList: true }); menu.prepend(b); }
})();
