/* Pais Patents — the five US Navy filings by Salvatore Cezar Pais, with an animated blueprint
 * cross-section of each machine, drawn from the patent's own description of its parts.
 *
 *   craft   US 10,144,532 B2   Craft using an inertial mass reduction device
 *   heem    US 10,135,366 B2   Electromagnetic field generator (HEEMFG, the "Pais Effect")
 *   rtsc    US 2019/0058105 A1 Piezoelectricity-induced room temperature superconductor
 *   fusion  US 2019/0295733 A1 Plasma compression fusion device
 *   hfgw    US 10,322,827 B2   High frequency gravitational wave generator
 *
 * This file is the drawing engine and the record; pais.js builds the Pais Patents page from
 * window.PaisViz. Diagrams are illustrations of the text, not copies of the patent figures.
 * Uses window.TMBFX (reactor.js) for the reduced-motion flag when it is present.
 */
(function () {
  'use strict';
  var FX = window.TMBFX || {};
  var still = /[?&]still=1\b/.test(location.search);
  var reduce = !!FX.reduce || still || !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  var TAU = Math.PI * 2;
  var C = { ink: '190,225,255', amb: '255,176,87', teal: '94,240,192', red: '255,107,138', blu: '107,182,255',
            grn: '125,255,176', pnk: '255,143,208', vio: '165,139,255', ion: '89,243,255', alp: '255,95,174', yel: '255,236,150' };
  var HAND = '"Architects Daughter", "Bradley Hand", "Segoe Print", cursive';
  var MONO = '"JetBrains Mono", ui-monospace, Menlo, monospace';

  function clamp(v, a, b) { return v < a ? a : v > b ? b : v; }
  function rgba(c, a) { return 'rgba(' + c + ',' + clamp(a, 0, 1).toFixed(3) + ')'; }
  function bell(u) { return Math.exp(-u * u); }
  function mono(px) { return '500 ' + px + 'px ' + MONO; }
  function hand(px) { return px + 'px ' + HAND; }
  function esc(s) { return String(s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function text(c, s, x, y, font, color, align) {
    c.font = font; c.fillStyle = color; c.textAlign = align || 'left'; c.textBaseline = 'middle'; c.fillText(s, x, y);
  }
  // seeded noise so every diagram looks the same each time it is drawn
  function rng(seed) { return function () { seed = (seed * 1664525 + 1013904223) >>> 0; return seed / 4294967296; }; }

  /* ── a callout: dot on the part, an elbow line, a mono label and an optional hand note ── */
  function callout(c, s, px, py, lx, ly, label, note, rgb) {
    var right = lx >= px;
    c.strokeStyle = rgba(rgb || C.grn, 0.7); c.lineWidth = 1;
    c.beginPath(); c.moveTo(px, py); c.lineTo(lx, ly); c.lineTo(lx + (right ? 14 : -14), ly); c.stroke();
    c.fillStyle = rgba(rgb || C.grn, 0.95); c.beginPath(); c.arc(px, py, 2, 0, TAU); c.fill();
    var tx = lx + (right ? 18 : -18), al = right ? 'left' : 'right';
    text(c, label, tx, ly, mono(s.labelPx || (s.small ? 8 : 9)), rgba(rgb || C.grn, 0.98), al);
    if (note) text(c, note, tx, ly + (s.small ? 12 : 14), hand(s.small ? 11.5 : 13), rgba(rgb || C.grn, 0.78), al);
  }

  /* ── the sheet: blueprint paper, grid, frame, titles ── */
  function paper(c, s, d) {
    var W = s.W, H = s.H;
    var g = c.createLinearGradient(0, 0, 0, H);
    g.addColorStop(0, '#0d2363'); g.addColorStop(1, '#081644');
    c.fillStyle = g; c.fillRect(0, 0, W, H);
    c.lineWidth = 1;
    for (var x = 0.5, k = 0; x < W; x += 14, k++) { c.strokeStyle = rgba(C.ink, k % 5 ? 0.045 : 0.1); c.beginPath(); c.moveTo(x, 0); c.lineTo(x, H); c.stroke(); }
    for (var y = 0.5, j = 0; y < H; y += 14, j++) { c.strokeStyle = rgba(C.ink, j % 5 ? 0.045 : 0.1); c.beginPath(); c.moveTo(0, y); c.lineTo(W, y); c.stroke(); }
    c.strokeStyle = rgba(C.ink, 0.18); c.strokeRect(5.5, 5.5, W - 11, H - 11);
    if (s.small) {                       // phone width: the handwritten name on its own, the number below
      text(c, d.hand, 14, 20, hand(15), 'rgba(255,255,255,0.95)');
      text(c, d.no, W - 14, H - 15, mono(7), rgba(C.ink, 0.5), 'right');
      return;
    }
    if ('letterSpacing' in c) c.letterSpacing = '1.2px';
    c.font = mono(9.5);
    var room = W - 60 - (c.font = hand(21), c.measureText(d.hand).width);
    c.font = mono(9.5);
    var fig = c.measureText(d.fig).width <= room ? d.fig : d.figShort;
    if (c.measureText(fig).width <= room) text(c, fig, 16, 20, mono(9.5), rgba(C.ink, 0.9));
    if ('letterSpacing' in c) c.letterSpacing = '0px';
    text(c, d.hand, W - 16, 24, hand(21), 'rgba(255,255,255,0.95)', 'right');
    text(c, d.no + ' · ' + d.stamp, W - 16, H - 15, mono(8), rgba(C.ink, 0.5), 'right');
  }

  /* ════════════ 1 · CRAFT USING AN INERTIAL MASS REDUCTION DEVICE ════════════ */
  // Both sections reserve space for the sheet title and the patent number. At
  // phone widths the leaders move above and below the section instead of vanishing.
  function sectionLayout(s, ratio) {
    s.cx = s.W / 2; s.cy = s.H / 2 + 7;
    s.labelPx = s.W >= 980 ? 11.5 : (s.W >= 730 ? 10 : 9.5);
    s.sideNotes = s.W >= 605 && s.H >= 210;
    var margin = s.sideNotes ? (s.W >= 980 ? 231 : (s.W >= 730 ? 178 : 139)) : 22;
    s.A = Math.max(1, Math.min(s.W / 2 - margin, (s.W - 18) / 2.21, (s.H - 76) * 0.445 / ratio));
    s.B = s.A * ratio;
    s.endNotes = !s.sideNotes && s.H / 2 - s.B >= 50 && s.W >= 288;
    s.endY = Math.min(s.H / 2 - 44, s.B + 66);
  }

  var CRAFT = {
    no: 'US 10,144,532 B2', stamp: 'AFTER FIG. 2', hand: 'Inertial Mass Reduction Craft',
    fig: 'CRAFT · CROSS-SECTION · RESONANT CAVITY SHROUD 156', figShort: 'CRAFT · CROSS-SECTION',
    layout: function (s) {
      sectionLayout(s, 0.447);
      var r = rng(7); s.gas = [];
      for (var i = 0; i < 84; i++) s.gas.push({ a: r(), f: 0.89 + r() * 0.10, v: (r() - 0.5) * 0.084 });
    },
    draw: function (c, s, t) {
      var cx = s.cx, cy = s.cy, A = s.A, B = s.B, i;
      function section(f, pulse) {
        c.beginPath();
        for (var j = 0; j <= 4; j++) {
          var x = j % 2 ? 0 : (j === 2 ? -1 : 1);
          var y = j % 2 ? (j === 1 ? -1 : 1) : 0;
          if (!j) { c.moveTo(cx + A * f, cy); continue; }
          if (pulse) {
            for (var k = 1; k < 42; k++) {
              var u = k / 42, wt = 3 * Math.sin(u * TAU * 4 - t * 2.7) * Math.sin(u * Math.PI);
              c.lineTo(cx + (A * f + wt) * (x * u - y * (1 - u)), cy + (B * f + wt) * (y * u + x * (1 - u)));
            }
          }
          c.lineTo(cx + A * f * x, cy + B * f * y);
        }
        c.closePath();
      }
      // FIG. 2 mirrors both conical portions of the shroud. A thin annulus of
      // xenon separates the outer charged wall and the inner insulating wall.
      c.save(); c.lineJoin = 'round'; c.lineWidth = 1;
      section(1.105, true); c.strokeStyle = rgba(C.ion, 0.55 + 0.18 * Math.cos(t * 2)); c.stroke();
      section(1); c.fillStyle = rgba(C.vio, 0.23); c.fill();
      c.strokeStyle = 'rgba(229,247,255,0.96)'; c.lineWidth = 1.7; c.stroke();
      section(0.974); c.strokeStyle = rgba(C.ink, 0.6); c.lineWidth = 0.9; c.stroke();
      for (i = 0; i < s.gas.length; i++) {
        var point = s.gas[i], u = (point.a + t * point.v) % 1;
        if (u < 0) u += 1;
        var x = 1 - 4 * Math.min(u, 1 - u), y = (u < 0.5 ? -1 : 1) * (1 - Math.abs(x));
        c.fillStyle = rgba(C.vio, 0.84); c.beginPath();
        c.arc(cx + A * x * point.f, cy + B * y * point.f, 1.1, 0, TAU); c.fill();
      }
      section(0.885); c.fillStyle = '#0b1c48'; c.fill(); c.strokeStyle = rgba(C.ink, 0.88); c.lineWidth = 1.3; c.stroke();
      c.setLineDash([8, 5, 2, 5]); c.strokeStyle = rgba(C.ink, 0.48); c.lineWidth = 0.9;
      c.beginPath(); c.moveTo(cx - A * 1.04, cy); c.lineTo(cx + A * 1.04, cy);
      c.moveTo(cx, cy - B); c.lineTo(cx, cy + B); c.stroke(); c.setLineDash([]);
      [-1, 1].forEach(function (side) {
        [-1, 1].forEach(function (dir) {
          // Microwave fronts travel through each cavity from its emitter at the apex.
          var ex = cx + side * A * 0.894, ey = cy + dir * B * 0.05;
          c.save(); c.translate(ex, ey); c.rotate(-side * dir * Math.atan2(B, A));
          c.fillStyle = rgba(C.amb, 0.98); c.fillRect(-A * 0.016, -B * 0.026, A * 0.032, B * 0.052); c.restore();
          for (var j = 0; j < 8; j++) {
            var u = (t * 0.15 + j / 8) % 1;
            var x = ex - side * A * 0.893 * u, y = ey + dir * B * 0.879 * u;
            c.strokeStyle = rgba(C.amb, 0.86 * (1 - u)); c.lineWidth = 1.1;
            c.beginPath(); c.moveTo(x - side * B * 0.021, y - dir * B * 0.039);
            c.quadraticCurveTo(x - side * B * 0.02, y, x + side * B * 0.021, y + dir * B * 0.039); c.stroke();
          }
        });
      });
      function module(x, y, w, h, number, color) {
        var px = cx + A * x, py = cy + B * y;
        c.fillStyle = '#102553'; c.fillRect(px, py, w * A, h * B);
        c.strokeStyle = rgba(color, 0.94); c.lineWidth = 1.05; c.strokeRect(px, py, w * A, h * B);
        if (h * B > 8 && !s.sideNotes && !s.endNotes) text(c, number, px + 0.5 * A * w, py + 0.5 * B * h, mono(clamp(B * 0.085, 7, 11)), rgba(color, 1), 'center');
      }
      // 58 encloses the power plant separately from the crew and cargo, as drawn in FIG. 2.
      module(-0.505, -0.132, 0.254, 0.264, '', C.ink);
      module(-0.218, -0.307, 0.392, 0.338, '', C.ink);
      module(-0.481, -0.083, 0.205, 0.166, '56', C.amb);
      module(-0.195, -0.256, 0.344, 0.228, '55', C.blu);
      module(-0.195, -0.134, 0.098, 0.106, '57', C.grn);
      if (s.sideNotes) {
        var offset = Math.min(A * 1.15, s.W * 0.5 - (s.W >= 980 ? 207 : (s.W >= 730 ? 163 : 118)));
        var left = cx - offset, right = cx + offset;
        var gap = Math.min((s.H - 91) / 2, Math.max(54, B * 0.85));
        var notes = s.H > 265 && s.W >= 980;
        callout(c, s, cx - A * 0.37, cy - B * 0.6, left, cy - gap, 'CAVITY 150', notes ? 'xenon 155' : '', C.vio);
        callout(c, s, cx - A * 0.38, cy, left, cy + gap * 0.39, 'POWER PLANT 56', notes ? 'shielded by cage 58' : '', C.amb);
        callout(c, s, cx - A * 0.14, cy - B * 0.08, left, cy + gap, 'CARGO BAY 57', '', C.grn);
        callout(c, s, cx + A * 0.37, cy - B * 0.63, right, cy - gap, 'OUTER WALL 100', notes ? 'electrically charged' : '', C.ink);
        callout(c, s, cx + A * 0.894, cy - B * 0.05, right, cy - gap * 0.25, s.W < 730 ? 'EMITTER 300' : 'MICROWAVE EMITTER 300', '', C.amb);
        callout(c, s, cx + A * 0.093, cy - B * 0.14, right, cy + gap * 0.4, s.W < 730 ? 'CREW 55' : 'CREW COMPARTMENT 55', '', C.blu);
        callout(c, s, cx + A * 0.31, cy + B * 0.575, right, cy + gap, 'INNER WALL 200', notes ? 'electrically insulated' : '', C.ink);
      } else if (s.endNotes) {
        callout(c, s, cx - A * 0.38, cy, cx - A * 0.48, cy - s.endY, 'POWER 56', '', C.amb);
        callout(c, s, cx + A * 0.05, cy - B * 0.14, cx + A * 0.37, cy - s.endY, 'CREW 55', '', C.blu);
        callout(c, s, cx - A * 0.14, cy - B * 0.08, cx - A * 0.42, cy + s.endY, 'CARGO 57', '', C.grn);
        callout(c, s, cx + A * 0.325, cy + B * 0.595, cx + A * 0.42, cy + s.endY, 'CAVITY 150', '', C.vio);
      }
      c.restore();
    }
  };

  /* ════════════ 2 · ELECTROMAGNETIC FIELD GENERATOR (HEEMFG) ════════════ */
  var HEEM = {
    no: 'US 10,135,366 B2', stamp: 'AFTER FIG. 1', hand: 'High Energy EM Field Generator',
    fig: 'SPHERICAL SHELL 100 · SIDE SECTION', figShort: 'SPHERICAL SHELL · SECTION',
    layout: function (s) {
      s.cx = s.W / 2; s.cy = s.H / 2 + 7;
      s.sideNotes = s.W >= 550;
      s.labelPx = s.W >= 980 ? 11.5 : s.W >= 730 ? 10 : 9;
      var margin = s.sideNotes ? (s.W >= 730 ? 195 : 141) : 23;
      s.R = Math.max(1, Math.min((s.H - 84) / 2, s.W / 2 - margin));
    },
    draw: function (c, s, t) {
      var cx = s.cx, cy = s.cy, R = s.R;
      // FIG. 1 is the side elevation. Preserve the vertical shaft and equatorial
      // struts in this section, even while the shell rotates around the shaft.
      c.save(); c.translate(cx, cy); c.scale(R, R); c.lineWidth = 1.1 / R;
      function ring(x, y, r, stroke, fill) {
        c.beginPath(); c.arc(x, y, r, 0, TAU);
        if (fill) { c.fillStyle = fill; c.fill(); }
        if (stroke) { c.strokeStyle = stroke; c.stroke(); }
      }
      function block(x, y, w, h, color) {
        c.fillStyle = rgba(color, 0.18); c.fillRect(x, y, w, h);
        c.strokeStyle = rgba(color, 0.91); c.strokeRect(x, y, w, h);
      }
      for (var i = 0; i < 3; i++) {
        var phase = (t * 0.33 + i / 3) % 1;
        ring(0, 0, 1 + phase * 0.45, rgba(C.ion, (1 - phase) * 0.46));
      }
      c.lineWidth = 1.5 / R;
      ring(0, 0, 1, rgba(C.ink, 1), rgba(C.blu, 0.29));
      c.lineWidth = 1 / R;
      ring(0, 0, 0.966, rgba(C.ink, 0.82), '#0b1c48');
      for (i = 0; i < 52; i++) {
        var a = i * TAU / 52, r = 0.983 + 0.003 * Math.sin(t * 23 + i);
        c.save(); c.rotate(a);
        c.fillStyle = rgba(C.yel, 0.64 + 0.26 * Math.cos(t * 4 + i));
        c.fillRect(r - 0.011, -0.034, 0.022, 0.068); c.restore();
      }
      // Opposite cut faces of the annular reactor 300, generator 400 and motor 500.
      // The two electrostatic generators are on the same centerline, one per pole.
      [-1, 1].forEach(function (side) {
        c.save(); c.scale(side, 1);
        block(0.178, -0.916, 0.032, 1.837, C.ink);
        block(0.21, -0.86, 0.117, 0.184, C.amb);
        for (var row = 0; row < 5; row++) for (var col = 0; col < 3; col++) {
          ring(0.232 + col * 0.036, -0.838 + row * 0.035, 0.013, null, rgba(C.amb, 0.87 + 0.12 * Math.sin(t * 4 + row)));
        }
        block(0.21, -0.676, 0.14, 0.258, C.red);
        block(0.21, -0.418, 0.082, 0.279, C.grn);
        for (var j = 0; j < 6; j++) {
          c.beginPath(); c.moveTo(0.213, -0.65 + j * 0.041); c.lineTo(0.348, -0.65 + j * 0.041); c.strokeStyle = rgba(C.red, 0.67); c.stroke();
        }
        block(0.21, 0.824, 0.071, 0.095, C.ink);
        c.beginPath(); c.moveTo(0.21, -0.139); c.lineTo(0.846, -0.139); c.lineTo(0.846, -0.066);
        c.lineTo(0.963, -0.066); c.lineTo(0.963, 0.066); c.lineTo(0.846, 0.066); c.lineTo(0.846, 0.139);
        c.lineTo(0.21, 0.139); c.closePath();
        c.fillStyle = rgba(C.teal, 0.17); c.fill(); c.strokeStyle = rgba(C.teal, 0.92); c.stroke();
        c.restore();
        var y = side * 0.56;
        ring(0, y - 0.2, 0.072, rgba(C.alp, 0.95), rgba(C.alp, 0.13));
        ring(0, y + 0.2, 0.072, rgba(C.alp, 0.95), rgba(C.alp, 0.13));
        c.beginPath(); c.moveTo(-0.072, y - 0.2); c.lineTo(-0.072, y + 0.2);
        c.moveTo(0.072, y - 0.2); c.lineTo(0.072, y + 0.2); c.stroke();
        for (var k = 0; k < 24; k++) {
          var step = ((k / 24 + t * 0.29) % 1) * 2, dir = step < 1 ? 1 : -1;
          var u = (step % 1) * (0.4 + Math.PI * 0.072), arc = (u - 0.4) / 0.072;
          var px = u < 0.4 ? 0.072 : 0.072 * Math.cos(arc);
          var py = u < 0.4 ? u - 0.2 : 0.2 + 0.072 * Math.sin(arc);
          ring(px * dir, y + py * dir, 0.013, null, rgba(dir === side ? C.alp : C.ink, 1));
        }
      });
      block(-0.21, -0.139, 0.42, 0.278, C.teal);
      c.setLineDash([6 / R, 4 / R]); c.strokeStyle = rgba(C.ink, 0.4);
      c.beginPath(); c.moveTo(0, -1.045); c.lineTo(0, 1.045); c.moveTo(-1.045, 0); c.lineTo(1.045, 0); c.stroke();
      c.restore();
      if (s.sideNotes) {
        var off = Math.min(R + 68, cx - (s.W >= 730 ? 178 : 132));
        var left = cx - off, right = cx + off, notes = s.W >= 850 && R > 127;
        callout(c, s, cx - R * 0.269, cy - R * 0.772, left, cy - R * 0.85, 'PEBBLE BED 300', notes ? 'annular reactor' : '', C.amb);
        callout(c, s, cx - R * 0.346, cy - R * 0.548, left, cy - R * 0.55, 'GENERATOR 400', notes ? 'thermal to electric' : '', C.red);
        callout(c, s, cx - R * 0.274, cy - R * 0.272, left, cy - R * 0.25, 'MOTOR 500', '', C.grn);
        callout(c, s, cx - R * 0.18, cy + R * 0.4, left, cy + R * 0.43, 'SUPPORT 101', '', C.ink);
        callout(c, s, cx - R * 0.252, cy + R * 0.872, left, cy + R * 0.86, 'BEARINGS 102', '', C.ink);
        callout(c, s, cx + R * 0.756, cy - R * 0.642, right, cy - R * 0.84, 'SHELL 100', notes ? 'embedded PZT modules' : '', C.yel);
        callout(c, s, cx + R * 0.072, cy - R * 0.377, right, cy - R * 0.35, 'PELLETRON 200', notes ? 'upper generator' : '', C.alp);
        callout(c, s, cx + R * 0.73, cy, right, cy + R * 0.19, 'STRUTS 103', notes ? 'cruciform frame' : '', C.teal);
        callout(c, s, cx + R * 0.072, cy + R * 0.543, right, cy + R * 0.67, 'PELLETRON 200', notes ? 'lower generator' : '', C.alp);
      } else if (s.W > 258 && R > 48) {
        // Keep the two axial chains unobstructed in the compact side view.
        var x = Math.min(R * 0.66, cx - 93), y0 = Math.min(R * 0.93, s.H / 2 - 45);
        callout(c, s, cx - R * 0.269, cy - R * 0.772, cx - x, cy - y0, 'BED 300', '', C.amb);
        callout(c, s, cx + R * 0.072, cy - R * 0.72, cx + x, cy - y0, 'GEN 200', '', C.alp);
        callout(c, s, cx - R * 0.252, cy + R * 0.872, cx - x, cy + y0, 'BEARING 102', '', C.ink);
        callout(c, s, cx + R * 0.072, cy + R * 0.72, cx + x, cy + y0, 'GEN 200', '', C.alp);
      }
    }
  };

  /* ════════════ 3 · PIEZOELECTRICITY-INDUCED ROOM TEMPERATURE SUPERCONDUCTOR ════════════ */
  var RTSC = {
    no: 'US 2019/0058105 A1', stamp: 'AFTER FIG. 2', hand: 'Room Temperature Superconductor',
    fig: 'COMPOSITE WIRE 100 · HELICAL COIL 200', figShort: 'WIRE 100 · COIL 200',
    layout: function (s) {
      s.detail = s.W >= 760 && s.H >= 269;
      s.cx = s.W * (s.detail ? 0.34 : 0.5); s.cy = s.H / 2 + 7;
      s.L = Math.min(s.cx * (s.detail ? 0.767 : 0.81), (s.H - 79) * 0.95);
      s.r = Math.min(s.L * 0.116, (s.H - 75) * 0.079);
    },
    draw: function (c, s, t) {
      var cx = s.cx, cy = s.cy, L = s.L, r = s.r;
      var Cx = L * 0.754, Rc = r * 1.8, x0 = cx - L;
      var dy = Math.min(s.H * 0.31, (s.H - 94) / 2);
      // FIG. 2 shows separate pulse supplies. Only the composite wire vibrates.
      function source(top, label, col, span, endY) {
        var y = cy + (top ? -dy : dy), w = 26;
        c.strokeStyle = rgba(col, 0.84); c.lineWidth = 1.35;
        c.beginPath(); c.moveTo(cx - span, endY); c.lineTo(cx - span, y); c.lineTo(cx - w, y);
        c.moveTo(cx + w, y); c.lineTo(cx + span, y); c.lineTo(cx + span, endY); c.stroke();
        c.fillStyle = '#102553'; c.fillRect(cx - w, y - 12, w * 2, 24); c.strokeRect(cx - w, y - 12, w * 2, 24);
        text(c, label, cx, y, mono(12), rgba(col, 1), 'center');
        if (dy > Rc + 40 && span > 79) {
          text(c, top ? 'COIL 200' : 'WIRE 100', cx, y + (top ? 26 : -26), mono(10), rgba(col, 0.98), 'center');
        }
        for (var i = 0; i < 4; i++) {
          var d = ((t * (top ? 0.64 : 0.39) + i / 4) % 1) * 2;
          var x = d < 1 ? cx - span + d * (span - w) : cx + w + (d - 1) * (span - w);
          c.fillStyle = rgba(col, 1); c.beginPath(); c.arc(x, y, 2.1, 0, TAU); c.fill();
        }
      }
      source(true, 'V*(t)', C.amb, Cx, cy - Rc);
      source(false, 'V(t)', C.teal, L * 1.146, cy);
      function yAt(x) {
        var kick = Math.pow(Math.max(0, Math.sin(t * 2.4)), 6);
        return cy + r * (0.04 + 0.14 * kick) * Math.sin(Math.PI * (x - x0) / (2 * L) * 3) * Math.sin(t * 26);
      }
      function helix(front) {
        // Use the same winding and terminal positions as the 3D cutaway.
        c.beginPath();
        for (var j = 0; j < 5; j++) {
          for (var i = 0; i <= 44; i++) {
            var phase = (i / 44 + (front ? 1 : 0)) * 0.5;
            var x = cx - Cx + 2 * Cx * (j + phase) / 5;
            var y = cy - Math.cos(TAU * phase) * Rc;
            if (!i) c.moveTo(x, y); else c.lineTo(x, y);
          }
        }
        c.strokeStyle = rgba(C.amb, front ? 0.99 : 0.58); c.lineWidth = 2.2; c.stroke();
      }
      helix(false);
      [-1, 1].forEach(function (side) {
        var x = cx + side * L;
        c.beginPath(); c.moveTo(x, cy - r); c.lineTo(cx + side * L * 1.146, cy); c.lineTo(x, cy + r); c.closePath();
        c.fillStyle = rgba(C.ink, 0.18); c.fill(); c.strokeStyle = rgba(C.ink, 0.94); c.lineWidth = 1.3; c.stroke();
      });
      var g = c.createLinearGradient(0, cy - r, 0, cy + r);
      g.addColorStop(0, 'rgba(120,140,200,0.55)'); g.addColorStop(0.45, 'rgba(60,78,140,0.77)'); g.addColorStop(1, 'rgba(30,40,90,0.75)');
      c.beginPath();
      for (var j = 0; j <= 140; j++) {
        var x = x0 + L * 2 * j / 140;
        if (j) c.lineTo(x, yAt(x) - r); else c.moveTo(x, yAt(x) - r);
      }
      for (j = 140; j >= 0; j--) {
        var x2 = x0 + L * 2 * j / 140; c.lineTo(x2, yAt(x2) + r);
      }
      c.closePath(); c.fillStyle = g; c.fill();
      [-1, 1].forEach(function (side) {
        c.beginPath();
        for (var i = 0; i <= 140; i++) {
          var x = x0 + L * 2 * i / 140;
          if (i) c.lineTo(x, yAt(x) + side * r); else c.moveTo(x, yAt(x) + side * r);
        }
        c.strokeStyle = rgba(C.teal, 0.97); c.lineWidth = Math.max(2, 0.16 * r); c.stroke();
        for (i = 0; i < 4; i++) {
          var u = (t * 0.39 + i / 4) % 1, px = x0 + 2 * L * u, py = yAt(px) + side * r;
          var pg = c.createRadialGradient(px, py, 0, px, py, 12);
          pg.addColorStop(0, 'rgba(240,255,250,0.95)'); pg.addColorStop(1, 'rgba(94,240,192,0)');
          c.fillStyle = pg; c.beginPath(); c.arc(px, py, 12, 0, TAU); c.fill();
        }
      });
      helix(true);
      if (!s.detail) return;
      var dx = s.W * 0.817, rad = Math.min(s.H * 0.106, 46), dy0 = s.H * 0.321, w = s.W * 0.106;
      c.strokeStyle = rgba(C.ink, 0.2); c.lineWidth = 1; c.beginPath();
      c.moveTo(s.W * 0.656, 68); c.lineTo(s.W * 0.656, s.H - 54); c.stroke();
      text(c, 'WIRE SECTION', dx, dy0 - rad - 17, mono(10), rgba(C.ink, 0.92), 'center');
      c.fillStyle = rgba(C.blu, 0.24); c.beginPath(); c.arc(dx, dy0, rad, 0, TAU); c.fill();
      c.strokeStyle = rgba(C.teal, 1); c.lineWidth = 4; c.stroke();
      text(c, 'CORE 110', dx, dy0, mono(9), rgba(C.ink, 1), 'center');
      text(c, 'PZT COATING 120', dx, dy0 + rad + 17, mono(10), rgba(C.teal, 1), 'center');
      // Different pulse frequencies are illustrative. The patent gives no fixed ratio.
      [C.amb, C.teal].forEach(function (color, i) {
        var freq = i ? 4 : 7, y = s.H * (i ? 0.839 : 0.687);
        text(c, i ? 'V(t)   · WIRE' : 'V*(t)  · COIL', dx - w, y - 15, mono(9), rgba(color, 0.96));
        c.beginPath();
        for (var k = 0; k <= 160; k++) {
          var u = k / 160, phase = (u * freq - t * (i ? 1.56 : 2.56)) % 1;
          var py = y + ((phase + 1) % 1 < 0.21 ? -5 : 8);
          if (!k) c.moveTo(dx - w, py); else c.lineTo(dx - w + 2 * w * u, py);
        }
        c.strokeStyle = rgba(color, 0.91); c.lineWidth = 1.4; c.stroke();
      });
    }
  };

  /* ════════════ 4 · PLASMA COMPRESSION FUSION DEVICE ════════════ */
  var FUSION = {
    no: 'US 2019/0295733 A1', stamp: 'AFTER FIG. 1', hand: 'Plasma Compression Fusion Device',
    fig: 'CROSS-DUCT 100 · TWO PAIRS OF DYNAMIC FUSORS 200', figShort: 'CROSS-DUCT · FUSORS',
    layout: function (s) {
      s.cx = s.W / 2; s.cy = s.H / 2 + 7;
      s.sideNotes = s.W >= 560;
      s.labelPx = s.W >= 980 ? 11.5 : s.W >= 730 ? 10 : 9;
      s.L = Math.max(1, Math.min((s.H - 72) / 3.02, (s.W / 2 - (s.sideNotes ? 140 : 17)) / 1.51));
      s.w = s.L * 0.364;
      var r = rng(19); s.gas = [];
      for (var i = 0; i < 40; i++) s.gas.push({ d: Math.floor(r() * 4), u: r(), o: (r() - 0.5) });
    },
    draw: function (c, s, t) {
      var cx = s.cx, cy = s.cy, L = s.L, w = s.w, i;
      var dirs = [[0, -1, 1], [0, 1, -1], [-1, 0, 1], [1, 0, -1]];   // [dx, dy, spin]: each opposed pair counter-spins
      var squeeze = 0.5 + 0.5 * Math.sin(t * 1.6);
      // the cross-shaped duct and its vacuum chamber 110
      function cross(e) {
        c.beginPath();
        c.moveTo(cx - w - e, cy - L - e); c.lineTo(cx + w + e, cy - L - e); c.lineTo(cx + w + e, cy - w - e); c.lineTo(cx + L + e, cy - w - e);
        c.lineTo(cx + L + e, cy + w + e); c.lineTo(cx + w + e, cy + w + e); c.lineTo(cx + w + e, cy + L + e); c.lineTo(cx - w - e, cy + L + e);
        c.lineTo(cx - w - e, cy + w + e); c.lineTo(cx - L - e, cy + w + e); c.lineTo(cx - L - e, cy - w - e); c.lineTo(cx - w - e, cy - w - e); c.closePath();
      }
      cross(L * 0.041); c.fillStyle = rgba(C.ink, 0.12); c.fill(); c.strokeStyle = rgba(C.ink, 0.85); c.lineWidth = 1.5; c.stroke();
      cross(0); c.fillStyle = '#050d30'; c.fill(); c.strokeStyle = rgba(C.ink, 0.5); c.lineWidth = 1; c.stroke();
      // magnetic flux funnelled from the four apexes into the core
      c.globalCompositeOperation = 'lighter';
      for (i = 0; i < 4; i++) {
        var d = dirs[i], ax = cx + d[0] * L * 0.32, ay = cy + d[1] * L * 0.32;
        for (var k = -2; k <= 2; k++) {
          var px = -d[1], py = d[0], spread = k * w * 0.18;
          c.beginPath(); c.moveTo(ax + px * spread * 0.3, ay + py * spread * 0.3);
          c.quadraticCurveTo(cx + d[0] * L * 0.15 + px * spread * (1.4 - squeeze * 0.6), cy + d[1] * L * 0.15 + py * spread * (1.4 - squeeze * 0.6), cx, cy);
          c.strokeStyle = rgba(C.vio, 0.35); c.lineWidth = 1; c.stroke();
        }
      }
      // plasma core 75: compressed, heated, held between the fusors
      var cr = w * (0.62 - 0.22 * squeeze);
      var pg = c.createRadialGradient(cx, cy, 0, cx, cy, cr * 2.2);
      pg.addColorStop(0, 'rgba(255,250,255,0.95)'); pg.addColorStop(0.3, rgba(C.pnk, 0.6 + 0.3 * squeeze)); pg.addColorStop(0.65, rgba(C.vio, 0.25)); pg.addColorStop(1, 'rgba(165,139,255,0)');
      c.fillStyle = pg; c.beginPath(); c.arc(cx, cy, cr * 2.2, 0, TAU); c.fill();
      c.globalCompositeOperation = 'source-over';
      // gas from the orifices 205
      for (i = 0; i < s.gas.length; i++) {
        var gp = s.gas[i], dd = dirs[gp.d], u = (gp.u + t * 0.4) % 1;
        var sx = cx + dd[0] * L * 0.42 - dd[1] * gp.o * w * 0.8, sy = cy + dd[1] * L * 0.42 + dd[0] * gp.o * w * 0.8;
        var gx = sx + (cx - sx) * u, gy = sy + (cy - sy) * u;
        c.fillStyle = rgba(C.grn, 0.85 * (1 - u)); c.beginPath(); c.arc(gx, gy, 1.5, 0, TAU); c.fill();
      }
      // the four counter-spinning conical fusors on their hollow shafts 220
      for (i = 0; i < 4; i++) {
        var df = dirs[i], ang = Math.atan2(df[1], df[0]);
        c.save(); c.translate(cx, cy); c.rotate(ang);
        var tip = L * 0.233, base = L * 0.91, hw = w * 0.895;
        // shaft (fuel conduit) out through the duct end
        c.fillStyle = rgba(C.ink, 0.18); c.fillRect(base, -w * 0.51, L * 0.6, w * 1.02);
        c.strokeStyle = rgba(C.ink, 0.7); c.lineWidth = 1; c.strokeRect(base, -w * 0.51, L * 0.6, w * 1.02);
        c.setLineDash([4, 7]); c.lineDashOffset = -t * 30; c.strokeStyle = rgba(C.grn, 0.9); c.lineWidth = 1.6;
        c.beginPath(); c.moveTo(base + L * 0.6, 0); c.lineTo(base, 0); c.stroke(); c.setLineDash([]);
        // cone with a smoothly curved apex 201
        c.beginPath(); c.moveTo(base, -hw); c.lineTo(tip + w * 0.22, -w * 0.18);
        c.quadraticCurveTo(tip - w * 0.05, 0, tip + w * 0.22, w * 0.18); c.lineTo(base, hw); c.closePath();
        var cg = c.createLinearGradient(0, -hw, 0, hw);
        cg.addColorStop(0, 'rgba(150,170,220,0.6)'); cg.addColorStop(0.5, 'rgba(70,90,160,0.75)'); cg.addColorStop(1, 'rgba(30,40,90,0.8)');
        c.fillStyle = cg; c.fill(); c.strokeStyle = rgba(C.ion, 0.85); c.lineWidth = 1.5; c.stroke();
        c.save(); c.clip();
        if (i === 0) {
          // FIG. 1 opens the upper fusor. The coil sits between two of the
          // grids, with a third grid nearer the gas orifices (see FIG. 3).
          c.fillStyle = '#0a163a'; c.fillRect(tip, -hw, base - tip, hw * 2);
          c.strokeStyle = rgba(C.yel, 0.97); c.lineWidth = clamp(L * 0.014, 1.25, 2.6);
          [0.526, 0.658, 0.816].forEach(function (u) {
            c.beginPath(); c.moveTo(L * u, -hw); c.lineTo(L * u, hw); c.stroke();
          });
          [-1, 1].forEach(function (side) {
            c.beginPath(); c.arc(L * 0.737, side * L * 0.145, L * 0.038, 0, TAU);
            c.fillStyle = rgba(C.amb, 0.58); c.fill(); c.strokeStyle = rgba(C.amb, 1); c.stroke();
          });
        } else for (var k2 = 0; k2 < 9; k2++) {   // rotation stripes; opposite fusors turn opposite ways
          var ph = (k2 / 9 * TAU + t * 4 * df[2]) % TAU, sv = Math.sin(ph);
          if (Math.cos(ph) < 0) continue;
          c.strokeStyle = rgba('220,235,255', 0.15 + 0.35 * Math.cos(ph)); c.lineWidth = 1;
          c.beginPath(); c.moveTo(base, sv * hw); c.lineTo(tip, sv * w * 0.15); c.stroke();
        }
        c.restore();
        [-1, 1].forEach(function (side) {
          c.fillStyle = rgba(C.grn, 0.95); c.beginPath(); c.arc(L * 0.412, side * L * 0.105, 2.1, 0, TAU); c.fill();
        });
        c.restore();
        // Rotation sense of each opposed pair
        text(c, df[2] > 0 ? '⟳' : '⟲', cx + df[0] * L * 0.66 + df[1] * w * 1.38, cy + df[1] * L * 0.66 - df[0] * w * 1.38, mono(16), rgba(C.alp, 0.98), 'center');
      }
      if (s.sideNotes) {
        var span = Math.min(L * 1.51 + 38, cx - (s.W >= 730 ? 172 : 127));
        var xLeft = cx - span, xRight = cx + span, notes = s.W >= 840 && L > 110;
        callout(c, s, cx - L * 0.145, cy - L * 0.737, xLeft, cy - L, 'COIL 203', notes ? 'toroidal winding' : '', C.amb);
        callout(c, s, cx - L * 0.6, cy - w * 0.52, xLeft, cy - L * 0.55, 'FUSORS 200', notes ? 'two opposing pairs' : '', C.ion);
        callout(c, s, cx - L * 0.14, cy + L * 0.09, xLeft, cy + L * 0.61, 'PLASMA CORE 75', '', C.pnk);
        callout(c, s, cx - w - 0.035 * L, cy + L * 0.79, xLeft, cy + L * 1.04, 'CROSS-DUCT 100', '', C.ink);
        callout(c, s, cx + L * 0.105, cy - L * 0.658, xRight, cy - L * 1.04, 'GRIDS 202', notes ? 'electrified meshes' : '', C.yel);
        callout(c, s, cx + L * 0.412, cy - L * 0.105, xRight, cy - L * 0.6, 'ORIFICES 205', notes ? 'gas injection' : '', C.grn);
        callout(c, s, cx + L * 1.32, cy + w * 0.5, xRight, cy + L * 0.44, 'SHAFT 220', notes ? 'hollow fuel conduit' : '', C.grn);
        callout(c, s, cx + w * 0.87, cy + L * 0.65, xRight, cy + L * 0.95, s.W >= 730 ? 'VACUUM CHAMBER 110' : 'CHAMBER 110', '', C.ink);
      } else if (s.W >= 263 && L > 45) {
        var dx = Math.min(0.725 * L, cx - 77), dy = Math.min(1.25 * L, s.H * 0.5 - 44);
        callout(c, s, cx - L * 0.145, cy - L * 0.737, cx - dx, cy - dy, 'COIL 203', '', C.amb);
        callout(c, s, cx + L * 0.105, cy - L * 0.658, cx + dx, cy - dy, 'GRIDS 202', '', C.yel);
        callout(c, s, cx - L * 0.468, cy + w * 0.38, cx - dx - 2, cy + dy, 'CONE 200', '', C.ion);
        callout(c, s, cx + w * 0.5, cy + L * 1.24, cx + dx, cy + dy, 'SHAFT 220', '', C.grn);
      }
    }
  };

  /* ════════════ 5 · HIGH FREQUENCY GRAVITATIONAL WAVE GENERATOR ════════════ */
  var HFGW = {
    no: 'US 10,322,827 B2', stamp: 'AFTER FIG. 1', hand: 'Gravitational Wave Generator',
    fig: 'GAS-FILLED SHELL 100 · COUNTER-SPINNING CAVITIES 300', figShort: 'SHELL 100 · CAVITIES 300',
    layout: function (s) { sectionLayout(s, 0.625); },
    draw: function (c, s, t) {
      var cx = s.cx, cy = s.cy, A = s.A, B = s.B;
      function section(f, color, width, fill) {
        c.beginPath(); c.ellipse(cx, cy, A * f, B * f, 0, 0, TAU);
        if (fill) { c.fillStyle = fill; c.fill(); }
        c.strokeStyle = color; c.lineWidth = width; c.stroke();
      }
      c.save();
      for (var i = 0; i < 4; i++) {
        var f = (t * 0.32 + i * 0.25) % 1;
        section(1 + f * 0.48, rgba(C.vio, 0.44 * (1 - f)), 1.1);
      }
      section(1, 'rgba(228,247,255,0.95)', 1.6, rgba(C.blu, 0.14));
      section(0.935, rgba(C.ink, 0.89), 1.2, '#0b1c48');
      c.save(); c.translate(cx, cy); c.scale(B, B);
      // The patent shows both cavities in elevation. Animate acoustic fronts and
      // indicate their opposite rotations without swinging the shafts out of plane.
      function cavity(lower) {
        var len = lower ? 0.86 : 0.98, h = lower ? 0.44 : 0.36;
        c.save();
        if (lower) c.rotate(Math.PI);
        c.translate(0.07, -0.24);
        c.lineWidth = 1.15 / B; c.strokeStyle = rgba(C.ink, 0.87);
        c.strokeRect(-0.018, 0, 0.036, 0.16);
        c.beginPath(); c.moveTo(-0.06, 0); c.lineTo(-0.06, -h); c.lineTo(len, 0); c.closePath();
        c.fillStyle = rgba(C.teal, 0.12); c.fill();
        c.lineWidth = 1.5 / B; c.strokeStyle = rgba(C.teal, 1); c.stroke();
        c.save(); c.clip();
        for (var j = 0; j < 7; j++) {
          var phase = (t * 0.42 + j / 7) % 1;
          c.beginPath(); c.arc(-0.05, -h * 0.33, phase * len, -Math.PI / 2, Math.PI / 2);
          c.strokeStyle = rgba(C.teal, 0.76 * (1 - phase)); c.lineWidth = 1.3 / B; c.stroke();
        }
        c.restore();
        c.fillStyle = rgba(C.ion, 0.96);
        [0.29, 0.72].forEach(function (u) {
          c.fillRect(-0.103, -h * u - 0.036, 0.043, 0.072);
          c.save(); c.translate(-0.06 + (len + 0.06) * u, -h * (1 - u)); c.rotate(Math.atan2(h, len + 0.06));
          c.fillRect(-0.043, -0.04, 0.086, 0.04); c.restore();
        });
        c.restore();
      }
      cavity(false); cavity(true);
      c.strokeStyle = rgba(C.ink, 0.93); c.lineWidth = 1 / B;
      c.strokeRect(-1.495, -0.044, 2.99, 0.088);
      c.strokeStyle = rgba(C.amb, 0.82); c.beginPath(); c.moveTo(-1.545, 0); c.lineTo(1.545, 0); c.stroke();
      [-1, 1].forEach(function (side) {
        c.save(); c.translate(1.545 * side, 0); c.rotate(Math.PI / 4);
        c.fillStyle = rgba(C.amb, 1); c.fillRect(-0.035, -0.035, 0.07, 0.07); c.restore();
        var u = (t * 0.66) % 1;
        c.beginPath(); c.arc(1.545 * side, 0, 0.08 + 0.17 * u, 0, TAU);
        c.strokeStyle = rgba(C.amb, 0.8 * (1 - u)); c.stroke();
      });
      // Wires 700 between the central motor, the electrical source and the inner shell.
      c.strokeStyle = rgba(C.grn, 0.78); c.lineWidth = 1.25 / B;
      c.beginPath(); c.moveTo(0.05, 0.09); c.lineTo(0.14, 0.16); c.lineTo(0.68, 0.16); c.lineTo(0.68, 0.63);
      c.lineTo(0.42, 0.63); c.lineTo(0.42, 0.897); c.stroke();
      c.fillStyle = '#102553'; c.fillRect(0.535, 0.27, 0.29, 0.18); c.strokeRect(0.535, 0.27, 0.29, 0.18);
      c.beginPath(); c.moveTo(0.745, 0.315); c.lineTo(0.63, 0.36); c.lineTo(0.73, 0.36); c.lineTo(0.615, 0.405); c.stroke();
      c.beginPath(); c.arc(0, 0, 0.118, 0, TAU); c.fill(); c.stroke();
      c.restore();
      var arrow = mono(clamp(B * 0.14, 11, 19));
      text(c, '⟳', cx + B * 0.45, cy - B * 0.64, arrow, rgba(C.teal, 0.95), 'center');
      text(c, '⟲', cx - B * 0.46, cy + B * 0.67, arrow, rgba(C.teal, 0.95), 'center');
      if (B > 75) text(c, '800', cx, cy, mono(clamp(B * 0.07, 8, 11)), rgba(C.grn, 1), 'center');
      if (s.sideNotes) {
        var offset = Math.min(A * 1.19, s.W * 0.5 - (s.W >= 980 ? 207 : (s.W >= 730 ? 163 : 118)));
        var left = cx - offset, right = cx + offset, gap = 0.82 * B, notes = s.H > 265 && s.W >= 980;
        callout(c, s, cx - A * 0.68, cy - B * 0.733, left, cy - gap, 'GAS SHELL 100', notes ? 'cermet outer wall' : '', C.ink);
        callout(c, s, cx - B * 1.545, cy, left, cy, 'EMITTER 400', '', C.amb);
        callout(c, s, cx - B * 0.35, cy + B * 0.34, left, cy + gap, 'CAVITY 300', notes ? 'counter-rotating pair' : '', C.teal);
        callout(c, s, cx + B * 0.31, cy - B * 0.514, right, cy - gap, s.W < 730 ? 'SOUND 200' : 'SOUND GENERATOR 200', '', C.ion);
        callout(c, s, cx + B * 0.87, cy - B * 0.042, right, cy - B * 0.25, 'SUPPORT 600', '', C.ink);
        callout(c, s, cx + B * 0.825, cy + B * 0.36, right, cy + gap, 'POWER SOURCE 500', '', C.grn);
      } else if (s.endNotes) {
        callout(c, s, cx - A * 0.246, cy - B * 0.97, cx - A * 0.39, cy - s.endY, 'SHELL 100', '', C.ink);
        callout(c, s, cx + B * 0.535, cy + B * 0.36, cx + A * 0.37, cy + s.endY, 'POWER 500', '', C.grn);
        callout(c, s, cx + B * 0.29, cy - B * 0.324, cx + A * 0.32, cy - s.endY, 'CAVITY 300', '', C.teal);
        callout(c, s, cx - B * 0.31, cy + B * 0.57, cx - A * 0.32, cy + s.endY, 'SOUND 200', '', C.ion);
      }
      c.restore();
    }
  };

  /* ════════════ the record ════════════ */
  var GP = 'https://patents.google.com/patent/';
  var PATENTS = [
    { key: 'craft', viz: CRAFT, gp: 'US10144532B2', no: 'US 10,144,532 B2', title: 'Craft using an inertial mass reduction device',
      status: 'lapsed', statusText: 'Granted · expired (fee)', dates: [['Filed', '28 Apr 2016'], ['Published', '2 Nov 2017'], ['Granted', '4 Dec 2018']],
      plain: 'Figure 2 shows a resonant cavity surrounding the whole craft. The model uses xenon in the gap between the insulated inner wall and the charged outer wall. Pais proposes that microwave emitters could vibrate the outer wall, polarize the surrounding vacuum and reduce inertial mass. He describes steering by exciting selected sections of the shroud. The cone at the leading edge may rotate.',
      claim: 'create a local polarized vacuum outside the outer resonant cavity wall',
      nums: [['Emitters', '300 MHz – 300 GHz'], ['Cavity Q', '10⁴ – 10⁹'], ['Wall', 'Al · Cu · YBCO · Nb'], ['Gas', 'xenon']],
      note: 'The examiner rejected the application as unbuildable. In December 2017 the Navy’s chief technology officer for naval aviation wrote to the patent office in support of it; it was allowed in October 2018 and granted that December.' },
    { key: 'heem', viz: HEEM, gp: 'US10135366B2', no: 'US 10,135,366 B2', title: 'Electromagnetic field generator and method to generate an electromagnetic field',
      status: 'lapsed', statusText: 'Granted · expired (fee)', dates: [['Filed', '24 Jul 2015'], ['Published', '26 Jan 2017'], ['Granted', '20 Nov 2018']],
      plain: 'Figures 1 and 2 show the spherical version for space. Two electrostatic generators sit along its axis. A motor would rotate the shell through a cross-shaped frame while embedded piezoelectric modules vibrate the surface. The patent proposes that this motion of a charged shell could generate a powerful outward field. Figures 3 and 4 show a hemisphere for sea use and a disc for land.',
      claim: 'the entire electromagnetic energy flux density is directed outward of the shell',
      nums: [['Reactor', '1 – 10 MW'], ['Inside', '~20 bar SF₆'], ['Field', '10²⁴ W/m² (claimed)'], ['Shells', 'sphere · hemi · disc']],
      note: 'This is the one the Navy tested. From October 2016 to September 2019 its HEEMFG project (about $508,000, most of it salaries) spun charged test articles; across 31 charged-spindle runs the effect was not observed, and the estimated charge reached was 2.9×10⁻⁸ C against the 1 C the theory calls for. The Navy’s summary: it “could not be proven”.' },
    { key: 'rtsc', viz: RTSC, gp: 'US20190058105A1', no: 'US 2019/0058105 A1', title: 'Piezoelectricity-induced room temperature superconductor',
      status: 'abandoned', statusText: 'Application · abandoned', dates: [['Filed', '16 Aug 2017'], ['Published', '21 Feb 2019'], ['Abandoned', 'Nov 2019']],
      plain: 'Figure 2 shows a wire with an insulating core and a lead zirconate titanate (PZT) coating. Separate sources pulse the wire and its helical coil at different frequencies. The filing proposes that this excitation could induce superconductivity at room temperature. The wire section exaggerates coating thickness. Coil pitch, pulse timing and vibration amplitude are illustrative.',
      claim: 'the current must be pulsed for maximum effect',
      nums: [['Coating', '≈ London depth (µm)'], ['PZT films', '> 100 MHz'], ['“Room temp”', '≥ 25 °C'], ['Follow-up', 'US 2019/0348597 A1']],
      note: 'The examiner issued a final rejection in April 2019 and the application was abandoned that November. A continuation for a “high temperature” version was also abandoned.' },
    { key: 'fusion', viz: FUSION, gp: 'US20190295733A1', no: 'US 2019/0295733 A1', title: 'Plasma compression fusion device',
      status: 'abandoned', statusText: 'Application · abandoned', dates: [['Filed', '22 Mar 2018'], ['Published', '26 Sep 2019'], ['Abandoned', 'Jul 2021']],
      plain: 'A cross-shaped duct around a vacuum chamber, with two pairs of opposed, counter-spinning cones (“dynamic fusors”) aimed at its center. Fuel gas, deuterium preferred, runs down their hollow shafts and out of orifices in the cones. Their charged, accelerating spin is claimed to produce concentrated magnetic flux and electromagnetic radiation that compress the gas into a plasma core, heat it and hold it between the cones, for fusion with net energy gain. The separate craft patent leaves its power source unspecified.',
      claim: 'the concentrated magnetic energy flux compresses a mixture of gases',
      nums: [['Vacuum', '~10⁻⁵ Torr'], ['Lawson', 'nTτ ≥ 3×10²¹ keV·s/m³'], ['Fields', '> 30 T (claimed)'], ['Fuels', 'D-D · D-T · p-¹¹B']],
      note: 'Never granted: the application was abandoned in July 2021 after office actions went unanswered.' },
    { key: 'hfgw', viz: HFGW, gp: 'US10322827B2', no: 'US 10,322,827 B2', title: 'High frequency gravitational wave generator',
      status: 'lapsed', statusText: 'Granted · expired (fee)', dates: [['Filed', '14 Feb 2017'], ['Published', '16 Aug 2018'], ['Granted', '18 Jun 2019']],
      plain: 'Figure 1 shows a gas-filled shell with microwave emitters at opposite ends. Two wedge-shaped cavities inside rotate in opposite directions. Sound generators drive their charged walls. Pais proposes that the interaction of electromagnetic fields from the shell and cavities could produce high-frequency gravitational waves. The offset axes and superconducting wiring are design options.',
      claim: 'propagating gravitational field fluctuations are generated',
      nums: [['Wire irradiation', '300 MHz – 300 GHz'], ['Flux', '10³³ W/m² (claimed)'], ['HFGW power', '10¹⁰ W (claimed)'], ['Cavity gas', 'He · Ne · Ar · Xe']],
      note: 'Granted in June 2019; it lapsed in 2023 when the maintenance fee went unpaid, like the other two granted patents.' }
  ];
  var TIMELINE = [
    ['2015-07', 'Field generator filed', 'f'], ['2016-04', 'Craft filed', 'f'], ['2016-10', 'Navy test program starts', 'n'],
    ['2017-02', 'Gravitational wave generator filed', 'f'], ['2017-08', 'Superconductor filed', 'f'], ['2017-12', 'Navy CTO letter backs the craft', 'n'],
    ['2018-03', 'Fusion device filed', 'f'], ['2018-11', 'Field generator granted', 'g'], ['2018-12', 'Craft granted', 'g'],
    ['2019-06', 'Gravitational wave generator granted', 'g'], ['2019-09', 'Testing ends: “could not be proven”', 'n'], ['2019-11', 'Superconductor abandoned', 'a'],
    ['2021-07', 'Fusion device abandoned', 'a'], ['2022–23', 'Granted patents lapse (fees unpaid)', 'a']
  ];
  // posts in this archive where @TMBSPACESHIPS answers someone talking about Pais
  var TMB_POSTS = ['1904936983530791239', '1873414378474934610', '1869044276686115298', '1905589226952933762', '1864136372056895836', '1912618190691029106', '1938602701190725972'];

  /* ════════════ shared with pais.js (the Pais Patents page) ════════════ */
  window.PaisViz = {
    C: C, reduce: reduce, still: still, TAU: TAU,
    rgba: rgba, clamp: clamp, text: text, mono: mono, hand: hand, esc: esc, paper: paper,
    list: PATENTS, timeline: TIMELINE, tmbPosts: TMB_POSTS
  };
})();
