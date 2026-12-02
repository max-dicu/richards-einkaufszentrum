'use strict';
// Richards Einkaufszentrum – TikTok-Trailer (genau 30 s, 1080x1920). Wird aus dem echten Spiel geschnitten.
(function () {
  const REC = window.__REC || /rec/.test(location.search);
  const rnd = (a, b) => a + Math.random() * (b - a);
  const lerp = (a, b, k) => a + (b - a) * Math.max(0, Math.min(1, k));
  const ease = k => { k = Math.max(0, Math.min(1, k)); return k * k * (3 - 2 * k); };
  const W = 1080, H = 1920;
  const R = document.createElement('canvas'); R.width = W; R.height = H; R.id = 'rec'; document.body.appendChild(R);
  const g = R.getContext('2d');
  const scare = document.createElement('canvas');
  const st = document.createElement('style');
  st.textContent = '#hud,#ck,#sub,#msg,#menu,#intro,#pause,#dead,#jump,#flashC,#touch{display:none!important}#c{opacity:0}#rec{position:fixed;left:50%;top:0;height:100vh;width:auto;transform:translateX(-50%);z-index:100;background:#000}body{background:#000}#tInfo{position:fixed;inset:0;z-index:200;display:flex;align-items:center;justify-content:center;color:#ccc;font:28px VT323,monospace;background:#000;text-align:center}';
  document.head.appendChild(st);
  const info = h => { let b = document.getElementById('tInfo'); if (!b) { b = document.createElement('div'); b.id = 'tInfo'; document.body.appendChild(b); } b.innerHTML = h; b.style.display = h ? 'flex' : 'none'; };
  info('Trailer lädt …');

  let RE, S, P, MG, MQ, CU, T0 = 0, last = 0, done = false, fired = new Set(), blackUntil = 0, scareUntil = 0, flashUntil = 0;

  function txt(s, y, size, o = {}) {
    g.save(); g.globalAlpha = o.a ?? 1; g.font = `${o.bold ? 'bold ' : ''}${size}px "${o.font || 'VT323'}"`; g.textAlign = 'center'; g.textBaseline = 'middle';
    const gl = o.glitch || 0;
    if (gl) { g.fillStyle = 'rgba(255,0,60,.75)'; g.fillText(s, W / 2 + rnd(-gl, gl), y + rnd(-gl / 2, gl / 2)); g.fillStyle = 'rgba(0,255,220,.6)'; g.fillText(s, W / 2 + rnd(-gl, gl), y); }
    g.lineWidth = size / 7; g.strokeStyle = 'rgba(0,0,0,.9)'; g.lineJoin = 'round'; g.strokeText(s, W / 2, y); g.fillStyle = o.col || '#f2ead0'; g.fillText(s, W / 2, y); g.restore();
  }
  const type = (s, lt, cps = 18) => s.slice(0, Math.max(0, Math.floor(lt * cps)));
  const once = (k, fn) => { if (!fired.has(k)) { fired.add(k); fn(); } };
  const SFX = () => RE.SFX;

  function keepCalm() { // Spiel-Zufall abschalten
    Object.assign(S, { evT: 999, itemT: 999, annT: 999, custT: 999, halluT: 999, inv: 99, health: 3, battery: 1, flash: true, coffeeCD: 99 });
    if (S.sanity < 30) S.sanity = 30;
  }
  function cam(x, z, yaw, pitch = 0) { P.x = x; P.z = z; P.yaw = yaw; P.pitch = pitch; }
  function hideAll() { MG.active = false; MG.g.visible = false; MQ.g.visible = false; RE.ghost.visible = false; }

  // ---------------- Timeline ----------------
  function hideNew() { const C = RE.CA, N = RE.NI, M = RE.MA; C.active = false; C.g.visible = false; RE.EV.nina && (RE.EV.nina.on = false); N.g.visible = false; if (RE.EV.masik) RE.EV.masik.on = false; M.g.visible = false; }
  function masikAt(x, y, z) { const M = RE.MA; M.x = x; M.z = z; M.g.visible = true; M.g.position.set(x, y, z); if (RE.EV.masik) { RE.EV.masik.on = true; RE.EV.masik.t = 99; RE.EV.masik.rt = 99; RE.EV.masik.look = 0; } }
  // Schnittplan (genau 30 s): Intro, Gang, Kasse, Puppe, Carolina, Nina, Pusha, Stromausfall, Verfolgung, Stille, Logo
  const B0 = 2.2, B1 = 5.0, B2 = 8.0, B3 = 10.2, B4 = 13.2, B5 = 15.4, B6 = 17.6, B7 = 19.6, B8 = 25.3, B9 = 25.8, B10 = 30.0;
  function direct(t, dt) {
    keepCalm();
    // Schwarz + Text
    if (t < B0) {
      hideAll(); hideNew(); S.power = true; S.sanity = 100; cam(0, 8, 0, .04);
      once('i1', () => SFX().mstep({ x: P.x, z: P.z - 3 }));
      once('i2', () => setTimeout(() => SFX().mstep({ x: P.x, z: P.z - 2 }), 1000));
      return { black: true, draw: () => { txt(type('22:00 UHR.', t - .2, 16), 860, 120); if (t > 1.0) txt(type('NACHTSCHICHT.', t - 1.0, 16), 1000, 120, { col: '#c11', glitch: Math.random() < .15 ? 12 : 0 }); } };
    }
    // Fahrt durch den Gang, oben auf dem Regal leuchten Masiks Augen
    if (t < B1) {
      const lt = t - B0, k = lt / (B1 - B0); cam(0, lerp(8.5, 2.5, ease(k)), Math.sin(t * .6) * .05, .06);
      masikAt(4, 2.62, -7); RE.MA.g.rotation.y = -.6;
      once('g1', () => setTimeout(() => SFX().whisper({ x: 0, z: -8 }), 1400));
      return { draw: () => { txt(type('RICHARD ARBEITET NACHTS', lt - .15, 24), 1180, 88); if (lt > 1.15) txt(type('IN EINEM SUPERMARKT …', lt - 1.15, 24), 1290, 88); } };
    }
    // Kasse
    if (t < B2) {
      once('cu', () => { hideNew(); if (CU) CU.c.g.visible = true; });
      const lt = t - B1; const hh = CU ? CU.c.headH : 2.2;
      const x = lerp(1.75, 0.95, ease(lt / 3)); cam(x, 13, Math.PI / 2 + Math.sin(t * 2) * .01, Math.atan2(hh - 1.6, x + 1.15) * .9);
      if (CU) { CU.max = 30; CU.pat = 30 * (1 - Math.min(.9, lt / 2.6)); }
      if (lt > 2.3) once('snap', () => { if (CU) { CU.c.jawKick = 1.6; CU.c.tilt = 1.5; } SFX().mini(); RE.MUSX.hit(); flashUntil = t + .12; });
      return { draw: () => { txt(type('… DER NIE SCHLIESST.', lt - .15, 24), 1180, 88); if (lt > 1.1) txt(type('VERKAUFE NIEMALS, WAS ATMET.', lt - 1.1, 28), 1290, 70, { col: '#e33' }); } };
    }
    // Puppe
    if (t < B3) {
      once('cuOff', () => { if (CU) CU.c.g.visible = false; });
      const lt = t - B2; const step = Math.min(3, Math.floor(lt / .55)); const zs = [-9, -3, 2.5, 6.4];
      cam(8, 8.6, 0, 0); MQ.g.visible = true; MQ.g.position.set(8, 0, zs[step]); MQ.g.rotation.y = 0;
      once('m' + step, () => { SFX().creak({ x: 8, z: zs[step] }); blackUntil = t + .07; RE.poseDoll(MQ); if (step === 3) RE.MUSX.hit(); });
      return { draw: () => txt('SCHAU NICHT WEG.', 1250, 100, { glitch: step === 3 ? 14 : 0 }) };
    }
    // Die wahre Carolina
    if (t < B4) {
      const lt = t - B3, C = RE.CA;
      once('ca', () => { MQ.g.visible = false; C.active = true; C.g.visible = true; C.x = -16; C.z = -3.5; C.state = 'hunt'; C.path = null; C.g.rotation.y = 0; RE.MUSX.hit(.8); });
      C.state = 'hunt'; C.tx = -16; C.tz = 7; cam(-16, 7.3, 0, .2);
      return { draw: () => { txt(type('SIE IST BLIND.', lt - .15, 20), 1180, 96); if (lt > 1.15) txt(type('ABER SIE HÖRT DICH.', lt - 1.15, 20), 1300, 96, { col: '#e33' }); if (lt > 2.0) txt('DIE WAHRE CAROLINA', 380, 80, { font: 'Special Elite', col: '#d8c890', glitch: Math.random() < .2 ? 10 : 0 }); } };
    }
    // Nina kehrt
    if (t < B5) {
      const lt = t - B4, N = RE.NI;
      once('ni', () => { RE.CA.active = false; RE.CA.g.visible = false; RE.EV.nina.on = true; RE.EV.nina.st = 0; RE.EV.nina.ht = 0; N.x = 8; N.z = -1.5; N.dir = 1; N.g.visible = true; });
      cam(8, 7.2, 0, .12); S.inv = 99;
      return { draw: () => { txt(type('NINA KEHRT.', lt - .15, 18), 1180, 110); if (lt > .95) txt(type('GEH IHR AUS DEM WEG.', lt - .95, 24), 1300, 72, { col: '#e7a' }); } };
    }
    // Pusha an der Information
    if (t < B6) {
      const lt = t - B5;
      once('pu', () => { RE.EV.nina.on = false; RE.NI.g.visible = false; RE.EV.pusha.on = true; RE.EV.pusha.t = 99; RE.EV.pusha.max = 99; RE.MUSX.hit(.6); });
      cam(-23.5, lerp(9.2, 11.4, ease(lt / 2.2)), Math.PI, .52);
      return { draw: () => { txt(type('PUSHA HAT FRAGEN.', lt - .15, 20), 1180, 96); if (lt > 1.05) txt(type('ANTWORTE RICHTIG.', lt - 1.05, 20), 1300, 80, { col: '#9cf' }); } };
    }
    // Stromausfall, Masik ganz nah im Lichtkegel
    if (t < B7) {
      const lt = t - B6;
      once('pw', () => { RE.EV.pusha.on = false; S.power = false; SFX().pdown(); RE.MUSX.hit(.9); });
      masikAt(4, 2.62, 1.2); RE.MA.g.rotation.y = -Math.PI / 2 - .4; cam(.3, 4.6, -1.0, .36);
      if (lt > 1.0) once('mw', () => { RE.MUSX.hit(.7); });
      return { draw: () => { txt('STROMAUSFALL.', 1180, 96, { col: '#e22', glitch: Math.random() < .2 ? 10 : 0 }); if (lt > .9) txt(type('MASIK SIEHT DICH.', lt - .9, 20), 1300, 80, { col: '#c8e040' }); } };
    }
    // Verfolgung durch Ruslan
    if (t < B8) {
      const lt = t - B7;
      once('chase', () => { hideNew(); S.power = true; S.sanity = 48; MG.active = true; MG.g.visible = true; MG.x = -8; MG.z = -15.5; MG.state = 'chase'; MG.lx = -8; MG.lz = -12; MG.lost = 0; MG.path = null; MG.g.rotation.y = 0; });
      S.sanity = Math.min(S.sanity, 48); if (MG.active && MG.state !== 'chase') MG.state = 'chase';
      const z = -11.5 + lt * 4.1; let yaw = Math.PI;
      if (lt > 2.3 && lt < 3.7) yaw = Math.PI - ease((lt - 2.3) / .35) * Math.PI + ease((lt - 3.3) / .35) * Math.PI;
      if (lt >= 4.4) { yaw = Math.PI - ease((lt - 4.4) / .2) * Math.PI; }
      if (lt < 4.4) { cam(-8 + Math.sin(lt * 7) * .06, z, yaw, -.02); P.bob += dt * 10; if (Math.sin(P.bob) < -.97) once('st' + Math.floor(P.bob / 6.28), () => SFX().step()); }
      if (lt >= 4.4) once('jump', () => { MG.active = false; MG.x = P.x; MG.z = P.z - 1.25; MG.g.position.set(MG.x, 0, MG.z); MG.g.rotation.y = 0; MG.head.rotation.set(0, 0, .25); MG.jaw.rotation.x = 1.1; P.pitch = .55; });
      if (lt >= 4.6) once('scare', () => { RE.drawScare(scare, 'leiterScare', 160, 284); scareUntil = t + 1.05; SFX().scream(); setTimeout(() => SFX().scream(), 150); RE.MUSX.hit(1.3); });
      return { draw: () => {
        if (lt < 2.3) { txt(type('UND WENN RUSLAN', lt - .1, 22), 1180, 92); if (lt > .95) txt(type('LÄCHELT …', lt - .95, 16), 1300, 100, { col: '#e33' }); }
        else if (lt > 3.2 && lt < 4.4) txt('LAUF.', 1100, 260, { col: '#e01010', glitch: 18, font: 'Special Elite' });
      } };
    }
    // Stille
    if (t < B9) {
      once('silence', () => { const a = RE.getAC(); if (a.master) a.master.gain.setTargetAtTime(0, a.AC.currentTime, .02); });
      hideAll(); hideNew(); return { black: true };
    }
    // Logo
    if (t < B10) {
      const lt = t - B9;
      once('logo', () => { const a = RE.getAC(); if (a.master) a.master.gain.setTargetAtTime(.9, a.AC.currentTime, .4); S.sanity = 70; RE.MUSX.hit(1.1); MG.active = false; MG.g.visible = true; MG.x = 0; MG.z = -14.5; MG.g.position.set(0, 0, -14.5); MG.g.rotation.y = 0; MG.armL.rotation.set(0, 0, 0); MG.armR.rotation.set(0, 0, 0); MG.jaw.rotation.x = .9; });
      cam(0, lerp(4, 1.6, lt / (B10 - B9)), 0, .02);
      if (Math.random() < .04) MG.head.rotation.set(rnd(-.3, .3), 0, Math.random() < .3 ? rnd(-1.4, 1.4) : rnd(-.2, .2));
      return { dim: .55, draw: () => {
        const gl = lt < .4 || Math.random() < .06 ? 16 : 0;
        txt('RICHARDS', 640, 190, { font: 'Special Elite', col: '#d8c890', glitch: gl });
        txt('EINKAUFSZENTRUM', 800, 108, { font: 'Special Elite', col: '#d8c890', glitch: gl });
        if (lt > .5) txt('RUSLAN · DIE WAHRE CAROLINA', 930, 50, { col: '#b33', a: Math.min(1, (lt - .5) * 2) });
        if (lt > .8) txt('NINA · PUSHA · MASIK', 1000, 50, { col: '#b33', a: Math.min(1, (lt - .8) * 2) });
        if (lt > 1.3) txt('JETZT GRATIS IM BROWSER', 1230, 86, { a: Math.min(1, (lt - 1.3) * 3) });
        if (lt > 1.7) txt('max-dicu.github.io', 1340, 70, { col: '#c8d86a', a: Math.min(1, (lt - 1.7) * 3) });
      } };
    }
    return null;
  }

  // ---------------- Render ----------------
  function frame(now) {
    if (done) return; requestAnimationFrame(frame);
    const dt = Math.min(.05, (now - last) / 1000); last = now; const FZ = new URLSearchParams(location.search).get('freeze'); const t = FZ ? +FZ : (now - T0) / 1000;
    const shot = direct(t, dt);
    if (!shot) return finish();
    if (shot.black || t < blackUntil) { g.fillStyle = '#000'; g.fillRect(0, 0, W, H); }
    else g.drawImage(RE.canvas, 0, 0, W, H);
    if (shot.dim) { g.fillStyle = `rgba(0,0,0,${shot.dim})`; g.fillRect(0, 0, W, H); }
    if (t < flashUntil) { RE.drawScare(scare, 'mouth', 160, 284); g.globalAlpha = .6; g.imageSmoothingEnabled = false; g.drawImage(scare, 0, 0, W, H); g.globalAlpha = 1; }
    if (t < scareUntil) { if (Math.random() < .35) RE.drawScare(scare, 'leiterScare', 160, 284); g.imageSmoothingEnabled = false; const s = 1.05 + Math.random() * .12; g.drawImage(scare, rnd(-30, 30) - W * (s - 1) / 2, rnd(-30, 30) - H * (s - 1) / 2, W * s, H * s); }
    if (shot.draw) shot.draw();
  }

  let rec = null, parts = [], mime = '';
  function finish() {
    done = true; g.fillStyle = '#000'; g.fillRect(0, 0, W, H);
    try { const a = RE.getAC(); a.master.gain.setTargetAtTime(0, a.AC.currentTime, .1); } catch (e) {}
    if (rec) {
      rec.onstop = async () => {
        info('💾 Video wird gespeichert …');
        try { const r = await fetch('http://127.0.0.1:8766/save?ext=' + (/mp4/.test(mime) ? 'mp4' : 'webm'), { method: 'POST', body: new Blob(parts, { type: mime }) }); info('✅ Gespeichert!<br><small>' + await r.text() + '</small><br><small>Fenster mit Alt + F4 schließen</small>'); }
        catch (e) { info('❌ Speichern fehlgeschlagen – läuft das Aufnahme-Fenster noch?'); }
      };
      setTimeout(() => rec.stop(), 300);
    } else info('Ende · R = nochmal · F = Vollbild');
  }
  addEventListener('keydown', e => { if (e.code === 'KeyR' && done) location.reload(); if (e.code === 'KeyF') document.fullscreenElement ? document.exitFullscreen() : document.documentElement.requestFullscreen(); }, true);

  async function start() {
    RE = window.RE; S = RE.S; P = RE.P; MG = RE.MG; MQ = RE.MQS[0];
    RE.MODES.normal.mstart = 9999; RE.MODES.normal.mann = 0;
    try { speechSynthesis.speak = () => {}; } catch (e) {}
    RE.setSize(W, H, 360);
    RE.startMode('normal'); RE.beginPlay();
    window.__face = 'sewn'; window.__kind = 'normal'; RE.spawnCustomer(); window.__face = null; window.__kind = null;
    CU = RE.getCU(); Object.assign(CU, { x: -1.15, z: 13, state: 'wait', path: [], pat: 999, max: 999 }); CU.c.g.rotation.y = Math.PI / 2; CU.c.g.visible = false;
    keepCalm(); hideAll();
    try { await Promise.all([document.fonts.load('100px VT323'), document.fonts.load('100px "Special Elite"')]); } catch (e) {}
    await new Promise(r => setTimeout(r, 2500));
    if (REC) {
      const stream = R.captureStream(60); const a = RE.getAC();
      if (a.AC) { const d = a.AC.createMediaStreamDestination(); const c = a.AC.createDynamicsCompressor(); a.master.connect(c); c.connect(d); d.stream.getAudioTracks().forEach(tr => stream.addTrack(tr)); }
      mime = ['video/mp4;codecs=avc1.640028,mp4a.40.2', 'video/mp4;codecs=avc1,mp4a', 'video/mp4', 'video/webm;codecs=vp9,opus', 'video/webm'].find(t => MediaRecorder.isTypeSupported(t));
      rec = new MediaRecorder(stream, { mimeType: mime, videoBitsPerSecond: 14000000, audioBitsPerSecond: 192000 });
      rec.ondataavailable = e => { if (e.data.size) parts.push(e.data); }; rec.start(1000);
    }
    info(''); const AT = +(new URLSearchParams(location.search).get('at') || 0); T0 = last = performance.now() - AT * 1000; requestAnimationFrame(frame);
  }
  addEventListener('load', () => { const w = () => window.RE ? setTimeout(start, 600) : setTimeout(w, 200); w(); });
})();
