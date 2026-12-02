/* =========================================================
   Laboratorio de simulaciones interactivas (sin dependencias)
   ========================================================= */
(function () {
  "use strict";

  if (window.__simTimer) { clearInterval(window.__simTimer); window.__simTimer = null; }
  window.stopSimulations = function () {
    if (window.__simTimer) { clearInterval(window.__simTimer); window.__simTimer = null; }
  };

  const fmt = (n, d) => Number(n).toFixed(d === undefined ? 3 : d);

  function canvas(width, height) {
    const c = document.createElement("canvas");
    c.className = "sim-canvas";
    const dpr = window.devicePixelRatio || 1;
    c.width = width * dpr;
    c.height = height * dpr;
    c.style.aspectRatio = width + "/" + height;
    const ctx = c.getContext("2d");
    ctx.scale(dpr, dpr);
    c._w = width; c._h = height;
    return { c, ctx };
  }

  function line(ctx, x1, y1, x2, y2, color, width) {
    ctx.strokeStyle = color; ctx.lineWidth = width || 2;
    ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.stroke();
  }
  function text(ctx, s, x, y, color, size, align) {
    ctx.fillStyle = color || "#a1a1aa";
    ctx.font = (size || 12) + "px ui-monospace, monospace";
    ctx.textAlign = align || "left";
    ctx.fillText(s, x, y);
  }
  function dot(ctx, x, y, color, r) {
    ctx.fillStyle = color; ctx.beginPath(); ctx.arc(x, y, r || 4, 0, Math.PI * 2); ctx.fill();
  }
  function axes(ctx, w, h, pad) {
    ctx.fillStyle = "#0e0e12"; ctx.fillRect(0, 0, w, h);
    line(ctx, pad, h - pad, w - pad / 2, h - pad, "#71717a", 1);
    line(ctx, pad, pad / 2, pad, h - pad, "#71717a", 1);
  }
  function readout(stats) {
    return '<div class="sim-readout">' + stats.map(s =>
      '<div class="sim-stat"><span>' + s[0] + '</span><strong>' + s[1] + '</strong></div>').join("") + "</div>";
  }
  function range(id, label, min, max, step, value) {
    return '<div class="sim-control"><label for="' + id + '">' + label + ' <b id="' + id + '-v">' + value + '</b></label>' +
      '<input id="' + id + '" type="range" min="' + min + '" max="' + max + '" step="' + step + '" value="' + value + '"></div>';
  }

  /* ---------- 1. Regresión lineal ---------- */
  function regresion(host) {
    const xs = [1, 2, 3, 4, 5, 6, 7, 8];
    const ys = [52, 55, 61, 64, 70, 72, 78, 82];
    const cv = canvas(640, 320);
    host.innerHTML = '<div class="lab-panel__head"><h3>Regresión lineal</h3><span>y = w·x + b</span></div>' +
      '<p class="lab-panel__desc">Mueve <strong>w</strong> y <strong>b</strong>: la recta cambia y el error se recalcula igual que en la plantilla de Excel.</p>' +
      '<div id="sim-canvas-host"></div>' +
      '<div class="sim-controls">' + range("sim-w", "Peso w (pendiente)", 0, 12, 0.1, 6.5) + range("sim-b", "Sesgo b (intercepto)", 30, 60, 1, 46) + '</div>' +
      '<div id="sim-stats"></div>' +
      '<p class="sim-note">Prueba w = 7 y b = 46; después ajusta hasta minimizar MSE. La mejor recta pasa por el centro de la nube de puntos.</p>';
    host.querySelector("#sim-canvas-host").appendChild(cv.c);
    const wEl = host.querySelector("#sim-w"), bEl = host.querySelector("#sim-b");

    function draw() {
      const w = +wEl.value, b = +bEl.value, pad = 42, X = x => pad + (x - 0.5) * (cv.c._w - pad * 1.5) / 8.5;
      const Y = y => cv.c._h - pad - (y - 45) * (cv.c._h - pad * 1.8) / 45;
      axes(cv.ctx, cv.c._w, cv.c._h, pad);
      xs.forEach((x, i) => dot(cv.ctx, X(x), Y(ys[i]), "#00e5ff", 5));
      cv.ctx.save(); cv.ctx.beginPath(); cv.ctx.rect(pad, 0, cv.c._w - pad, cv.c._h); cv.ctx.clip();
      line(cv.ctx, X(0.5), Y(w * 0.5 + b), X(9), Y(w * 9 + b), "#d500ff", 3);
      cv.ctx.restore();
      const err = xs.map((x, i) => (w * x + b) - ys[i]);
      const mae = err.reduce((a, e) => a + Math.abs(e), 0) / err.length;
      const mse = err.reduce((a, e) => a + e * e, 0) / err.length;
      host.querySelector("#sim-w-v").textContent = w.toFixed(1);
      host.querySelector("#sim-b-v").textContent = b;
      host.querySelector("#sim-stats").innerHTML = readout([["MAE", fmt(mae, 2)], ["MSE", fmt(mse, 1)], ["RMSE", fmt(Math.sqrt(mse), 2)], ["R²", fmt(1 - mse / 139, 3)]]);
    }
    wEl.addEventListener("input", draw); bEl.addEventListener("input", draw); draw();
  }

  /* ---------- 2. Descenso del gradiente ---------- */
  function gradiente(host) {
    const cv = canvas(640, 300);
    let epoch = 0, w = 0, alpha = 0.15, rows = [];
    host.innerHTML = '<div class="lab-panel__head"><h3>Descenso del gradiente</h3><span>L(w) = (w−4)² + 2</span></div>' +
      '<p class="lab-panel__desc">30 épocas visibles, como en la hoja de Excel. El objetivo es llegar a w = 4 con la menor pérdida posible.</p>' +
      '<div id="sim-canvas-host"></div>' +
      '<div class="sim-controls">' + range("sim-alpha", "Tasa de aprendizaje α", 0.01, 0.5, 0.01, 0.15) + '</div>' +
      '<div class="sim-actions"><button class="ui-btn ui-btn--primary ui-btn--cut" id="sim-step" type="button">1 época</button>' +
      '<button class="ui-btn ui-btn--secondary" id="sim-play" type="button">Reproducir</button>' +
      '<button class="ui-btn ui-btn--secondary" id="sim-reset" type="button">Reiniciar</button></div>' +
      '<div id="sim-stats"></div><table class="sim-table" id="sim-table"><thead><tr><th>época</th><th>w</th><th>gradiente</th><th>pérdida</th></tr></thead><tbody></tbody></table>' +
      '<p class="sim-note">Con α demasiado grande verás oscilación o divergencia: el mismo diagnóstico que en el Nivel 2.</p>';
    host.querySelector("#sim-canvas-host").appendChild(cv.c);

    function curve() {
      const pad = 42, W = cv.c._w, H = cv.c._h;
      const X = x => pad + x * (W - pad * 1.6) / 8;
      const Y = l => H - pad - l * (H - pad * 1.8) / 70;
      axes(cv.ctx, W, H, pad);
      const pts = [];
      for (let x = 0; x <= 8; x += 0.1) pts.push(X(x) + "," + Y(Math.pow(x - 4, 2) + 2));
      cv.ctx.strokeStyle = "#00e5ff"; cv.ctx.lineWidth = 3;
      cv.ctx.beginPath(); pts.forEach((p, i) => { const a = p.split(","); i ? cv.ctx.lineTo(+a[0], +a[1]) : cv.ctx.moveTo(+a[0], +a[1]); }); cv.ctx.stroke();
      rows.forEach(r => dot(cv.ctx, X(clamp(r.w)), Y(r.loss), "#d500ff", 3));
      if (rows.length) {
        const last = rows[rows.length - 1];
        dot(cv.ctx, X(clamp(last.w)), Y(last.loss), "#d500ff", 7);
        text(cv.ctx, "w=" + fmt(last.w, 2), X(clamp(last.w)) + 10, Y(last.loss) - 10, "#d500ff", 12);
      }
      text(cv.ctx, "w", W - 30, H - pad + 16, "#a1a1aa", 12);
      text(cv.ctx, "L", pad - 20, 24, "#a1a1aa", 12);
    }
    const clamp = x => Math.max(0, Math.min(8, x));
    function step() {
      if (epoch >= 30) { stop(); return; }
      const grad = 2 * (w - 4);
      w = w - alpha * grad;
      const loss = Math.pow(w - 4, 2) + 2;
      epoch++;
      rows.push({ epoch, w, grad, loss });
      render();
    }
    function stop() { window.stopSimulations(); const b = host.querySelector("#sim-play"); if (b) b.textContent = "Reproducir"; }
    function reset() { stop(); epoch = 0; w = 0; rows = []; render(); }
    function render() {
      alpha = +host.querySelector("#sim-alpha").value;
      host.querySelector("#sim-alpha-v").textContent = alpha.toFixed(2);
      curve();
      const last = rows[rows.length - 1] || { w: 0, loss: 18 };
      host.querySelector("#sim-stats").innerHTML = readout([["Época", epoch + "/30"], ["w actual", fmt(last.w, 3)], ["Pérdida", fmt(last.loss, 3)], ["Óptimo", "w = 4"]]);
      host.querySelector("#sim-table tbody").innerHTML = rows.map(r =>
        "<tr><td>" + r.epoch + "</td><td>" + fmt(r.w, 3) + "</td><td>" + fmt(r.grad, 3) + "</td><td>" + fmt(r.loss, 3) + "</td></tr>").join("");
      const tb = host.querySelector("#sim-table"); if (tb) tb.scrollTop = tb.scrollHeight;
    }
    host.querySelector("#sim-alpha").addEventListener("input", render);
    host.querySelector("#sim-step").addEventListener("click", step);
    host.querySelector("#sim-reset").addEventListener("click", reset);
    host.querySelector("#sim-play").addEventListener("click", function () {
      if (window.__simTimer) { stop(); return; }
      this.textContent = "Pausar";
      if (epoch >= 30) reset();
      window.__simTimer = setInterval(step, 350);
    });
    render();
  }

  /* ---------- 3. Activaciones ---------- */
  function activaciones(host) {
    const cv = canvas(640, 300);
    host.innerHTML = '<div class="lab-panel__head"><h3>Funciones de activación</h3><span>z = Σw·x + b</span></div>' +
      '<p class="lab-panel__desc">Arrastra <strong>z</strong> y compara la salida de Sigmoide, tanh y ReLU. Observa saturación y pendiente nula.</p>' +
      '<div id="sim-canvas-host"></div>' +
      '<div class="sim-controls">' + range("sim-z", "Valor z", -6, 6, 0.1, 0) + '</div>' +
      '<div id="sim-stats"></div>' +
      '<p class="sim-note">ReLU devuelve 0 para z negativo: ahí su pendiente es cero y el aprendizaje puede detenerse.</p>';
    host.querySelector("#sim-canvas-host").appendChild(cv.c);
    const zEl = host.querySelector("#sim-z");
    function draw() {
      const z = +zEl.value, W = cv.c._w, H = cv.c._h, pad = 42;
      const X = v => pad + (v + 6) * (W - pad * 1.5) / 12;
      const Y = v => H / 2 - v * (H - pad * 2) / 2.6;
      axes(cv.ctx, W, H, pad);
      line(cv.ctx, X(-6), Y(0), X(6), Y(0), "#71717a", 1);
      const fns = [
        { name: "sigmoide", color: "#d500ff", f: v => 1 / (1 + Math.exp(-v)) },
        { name: "tanh", color: "#00e5ff", f: v => Math.tanh(v) },
        { name: "ReLU", color: "#ff6b6b", f: v => Math.max(0, v) }
      ];
      fns.forEach(fn => {
        cv.ctx.strokeStyle = fn.color; cv.ctx.lineWidth = 2.5; cv.ctx.beginPath();
        for (let v = -6; v <= 6; v += 0.1) { const x = X(v), y = Y(fn.f(v)); v === -6 ? cv.ctx.moveTo(x, y) : cv.ctx.lineTo(x, y); }
        cv.ctx.stroke();
        dot(cv.ctx, X(z), Y(fn.f(z)), fn.color, 6);
      });
      line(cv.ctx, X(z), pad, X(z), H - pad, "#fafafa", 1);
      host.querySelector("#sim-z-v").textContent = z.toFixed(1);
      host.querySelector("#sim-stats").innerHTML = readout([
        ["z", fmt(z, 1)], ["Sigmoide", fmt(1 / (1 + Math.exp(-z)), 3)], ["tanh", fmt(Math.tanh(z), 3)], ["ReLU", fmt(Math.max(0, z), 3)]
      ]);
    }
    zEl.addEventListener("input", draw); draw();
  }

  /* ---------- 4. Matriz de confusión ---------- */
  function confusion(host) {
    const cv = canvas(640, 300);
    host.innerHTML = '<div class="lab-panel__head"><h3>Matriz de confusión</h3><span>TP · FP · TN · FN</span></div>' +
      '<p class="lab-panel__desc">Cambia los conteos y observa cómo se calculan accuracy, precision y recall.</p>' +
      '<div id="sim-canvas-host"></div>' +
      '<div class="sim-controls">' +
      [["sim-tp", "TP (verdaderos positivos)", 40], ["sim-fp", "FP (falsos positivos)", 10],
       ["sim-tn", "TN (verdaderos negativos)", 35], ["sim-fn", "FN (falsos negativos)", 15]].map(a =>
        '<div class="sim-control"><label for="' + a[0] + '">' + a[1] + '</label><input id="' + a[0] + '" type="number" min="0" value="' + a[2] + '"></div>').join("") +
      '</div><div id="sim-stats"></div>';
    host.querySelector("#sim-canvas-host").appendChild(cv.c);
    ["tp", "fp", "tn", "fn"].forEach(id => host.querySelector("#sim-" + id).addEventListener("input", draw));
    function draw() {
      const v = k => Math.max(0, +host.querySelector("#sim-" + k).value || 0);
      const tp = v("tp"), fp = v("fp"), tn = v("tn"), fn = v("fn"), total = tp + fp + tn + fn;
      const W = cv.c._w, H = cv.c._h;
      ctx_clear();
      function ctx_clear() { cv.ctx.fillStyle = "#0e0e12"; cv.ctx.fillRect(0, 0, W, H); }
      const x0 = 90, y0 = 60, cw = 200, ch = 90;
      const cells = [[x0, y0, "TP", tp, "#d500ff"], [x0 + cw, y0, "FP", fp, "#ff6b6b"], [x0, y0 + ch, "FN", fn, "#ff6b6b"], [x0 + cw, y0 + ch, "TN", tn, "#d500ff"]];
      text(cv.ctx, "PREDICHO →", x0, y0 - 18, "#00e5ff", 12);
      text(cv.ctx, "REAL ↓", 20, y0 + ch, "#00e5ff", 12);
      cells.forEach(([x, y, label, n, color]) => {
        cv.ctx.fillStyle = color; cv.ctx.globalAlpha = 0.14; cv.ctx.fillRect(x, y, cw, ch); cv.ctx.globalAlpha = 1;
        cv.ctx.strokeStyle = color; cv.ctx.lineWidth = 2; cv.ctx.strokeRect(x, y, cw, ch);
        text(cv.ctx, label + " = " + n, x + cw / 2, y + ch / 2 + 6, color, 18, "center");
      });
      const acc = total ? (tp + tn) / total : 0;
      const prec = tp + fp ? tp / (tp + fp) : 0;
      const rec = tp + fn ? tp / (tp + fn) : 0;
      host.querySelector("#sim-stats").innerHTML = readout([
        ["Accuracy", fmt(acc, 3)], ["Precision", fmt(prec, 3)], ["Recall", fmt(rec, 3)],
        ["F1", fmt(prec + rec ? 2 * prec * rec / (prec + rec) : 0, 3)]
      ]);
    }
    draw();
  }

  /* ---------- 5. Temperatura y muestreo ---------- */
  function temperatura(host) {
    const cv = canvas(640, 300);
    host.innerHTML = '<div class="lab-panel__head"><h3>Temperatura y probabilidad</h3><span>softmax(logits / T)</span></div>' +
      '<p class="lab-panel__desc">El modelo elige el siguiente token según una distribución de probabilidad. La temperatura aplana o afila esa distribución.</p>' +
      '<div id="sim-canvas-host"></div>' +
      '<div class="sim-controls">' + range("sim-logit", "Preferencia por “gato”", -3, 3, 0.1, 1.5) + range("sim-temp", "Temperatura T", 0.1, 2, 0.05, 1) + '</div>' +
      '<div id="sim-stats"></div>' +
      '<p class="sim-note">T baja: respuestas casi deterministas. T alta: más variación y mayor riesgo de alucinación.</p>';
    host.querySelector("#sim-canvas-host").appendChild(cv.c);
    ["sim-logit", "sim-temp"].forEach(id => host.querySelector("#" + id).addEventListener("input", draw));
    function draw() {
      const d = +host.querySelector("#sim-logit").value, T = +host.querySelector("#sim-temp").value;
      const pGato = 1 / (1 + Math.exp(-d / T)), pPerro = 1 - pGato;
      const W = cv.c._w, H = cv.c._h;
      cv.ctx.fillStyle = "#0e0e12"; cv.ctx.fillRect(0, 0, W, H);
      const bars = [["gato", pGato, "#d500ff"], ["perro", pPerro, "#00e5ff"]];
      bars.forEach(([label, p, color], i) => {
        const x = 120 + i * 260, h = (H - 90) * p;
        cv.ctx.fillStyle = color; cv.ctx.globalAlpha = 0.25; cv.ctx.fillRect(x, H - 50 - h, 130, h); cv.ctx.globalAlpha = 1;
        cv.ctx.strokeStyle = color; cv.ctx.strokeRect(x, H - 50 - h, 130, h);
        text(cv.ctx, label, x + 65, H - 28, color, 14, "center");
        text(cv.ctx, (p * 100).toFixed(1) + "%", x + 65, H - 55 - h - 8, color, 14, "center");
      });
      host.querySelector("#sim-logit-v").textContent = d.toFixed(1);
      host.querySelector("#sim-temp-v").textContent = T.toFixed(2);
      host.querySelector("#sim-stats").innerHTML = readout([["P(gato)", fmt(pGato, 3)], ["P(perro)", fmt(pPerro, 3)], ["T", T.toFixed(2)], ["Modo", T < 0.5 ? "preciso" : T > 1.2 ? "creativo" : "equilibrado"]]);
    }
    draw();
  }

  /* ---------- 6. K-Means ---------- */
  function kmeans(host) {
    const points = [[1.2, 2.1], [1.5, 2.4], [1.1, 1.9], [1.8, 2.7], [5.0, 5.2], [5.4, 4.9], [4.8, 5.5], [5.8, 5.0], [8.2, 1.5], [8.6, 1.9], [7.9, 1.2], [9.0, 2.2]];
    let centers = [[2, 2], [5, 5], [8, 2]], iter = 0;
    const cv = canvas(640, 320);
    host.innerHTML = '<div class="lab-panel__head"><h3>K-Means paso a paso</h3><span>3 centros, 12 puntos</span></div>' +
      '<p class="lab-panel__desc">Cada iteración asigna puntos al centro más cercano y luego mueve los centros a la media de su grupo.</p>' +
      '<div id="sim-canvas-host"></div>' +
      '<div class="sim-actions"><button class="ui-btn ui-btn--primary ui-btn--cut" id="sim-iter" type="button">1 iteración</button><button class="ui-btn ui-btn--secondary" id="sim-reset" type="button">Reiniciar</button></div>' +
      '<div id="sim-stats"></div><p class="sim-note">El algoritmo se detiene cuando los centros dejan de moverse: convergencia.</p>';
    host.querySelector("#sim-canvas-host").appendChild(cv.c);
    const colors = ["#d500ff", "#00e5ff", "#ff6b6b"];
    function draw(assign) {
      const W = cv.c._w, H = cv.c._h, pad = 40;
      const X = x => pad + x * (W - pad * 2) / 10;
      const Y = y => H - pad - y * (H - pad * 2) / 7;
      axes(cv.ctx, W, H, pad);
      points.forEach(([x, y], i) => dot(cv.ctx, X(x), Y(y), colors[assign ? assign[i] : 0], 5));
      centers.forEach(([x, y], k) => {
        dot(cv.ctx, X(x), Y(y), colors[k], 10);
        cv.ctx.strokeStyle = "#fafafa"; cv.ctx.lineWidth = 2; cv.ctx.beginPath(); cv.ctx.arc(X(x), Y(y), 14, 0, Math.PI * 2); cv.ctx.stroke();
        text(cv.ctx, "μ" + (k + 1), X(x) + 16, Y(y) - 12, colors[k], 12);
      });
      host.querySelector("#sim-stats").innerHTML = readout([["Iteración", iter], ["Grupos", "3"], ["Puntos", points.length], ["Centros", centers.map(c => c.map(n => n.toFixed(1)).join(",")).join(" | ")]]);
    }
    function iterate() {
      const assign = points.map(p => {
        const d = centers.map(c => Math.hypot(p[0] - c[0], p[1] - c[1]));
        return d.indexOf(Math.min.apply(null, d));
      });
      centers = centers.map((_, k) => {
        const members = points.filter((p, i) => assign[i] === k);
        if (!members.length) return centers[k];
        return [members.reduce((s, p) => s + p[0], 0) / members.length, members.reduce((s, p) => s + p[1], 0) / members.length];
      });
      iter++;
      draw(assign);
    }
    host.querySelector("#sim-iter").addEventListener("click", iterate);
    host.querySelector("#sim-reset").addEventListener("click", () => { centers = [[2, 2], [5, 5], [8, 2]]; iter = 0; draw(); });
    draw(points.map(p => p[0] < 3 ? 0 : p[1] > 3 ? 1 : 2));
  }

  /* ---------- 7. Convolución ---------- */
  function convolucion(host) {
    const img = [[0,0,0,0,0],[0,9,9,9,0],[0,9,0,9,0],[0,9,9,9,0],[0,0,0,0,0]];
    const kernels = {
      bordes: [[-1,-1,-1],[-1,8,-1],[-1,-1,-1]],
      enfoque: [[0,-1,0],[-1,5,-1],[0,-1,0]],
      desenfoque: [[1,1,1],[1,1,1],[1,1,1]]
    };
    host.innerHTML = '<div class="lab-panel__head"><h3>Convolución con kernels</h3><span>imagen 5×5 → mapa 3×3</span></div>' +
      '<p class="lab-panel__desc">Selecciona un filtro: el kernel se desliza sobre la imagen y produce un mapa de características.</p>' +
      '<div class="sim-controls"><div class="sim-control"><label for="sim-kernel">Kernel</label><select id="sim-kernel" class="inline-form__input">' +
      Object.keys(kernels).map(k => '<option value="' + k + '">' + k + '</option>').join("") + '</select></div></div>' +
      '<div id="sim-conv"></div><div id="sim-stats"></div>' +
      '<p class="sim-note">Valores positivos = bordes detectados; negativos = transiciones en dirección contraria.</p>';
    function draw() {
      const k = kernels[host.querySelector("#sim-kernel").value];
      const out = [];
      for (let r = 0; r < 3; r++) {
        out[r] = [];
        for (let c = 0; c < 3; c++) {
          let sum = 0;
          for (let kr = 0; kr < 3; kr++) for (let kc = 0; kc < 3; kc++) sum += img[r + kr][c + kc] * k[kr][kc];
          out[r][c] = host.querySelector("#sim-kernel").value === "desenfoque" ? Math.round(sum / 9) : sum;
        }
      }
      const grid = (matrix, cls) => '<div class="' + cls + '" style="display:grid;gap:3px;grid-template-columns:repeat(' + matrix[0].length + ',44px)">' +
        matrix.flat().map(v => '<div style="height:40px;display:flex;align-items:center;justify-content:center;font:13px ui-monospace,monospace;background:' +
          (v > 0 ? "rgba(204,255,0,.25)" : v < 0 ? "rgba(255,107,107,.25)" : "#18181f") + ';border:1px solid #4b4b55;color:#fafafa">' + v + '</div>').join("") + '</div>';
      host.querySelector("#sim-conv").innerHTML = '<div style="display:flex;flex-wrap:wrap;gap:var(--space-6);align-items:center;margin-top:var(--space-4)">' +
        '<div><p class="mono" style="font-size:11px;color:#00e5ff">IMAGEN 5×5</p>' + grid(img, "sim-grid-img") + '</div>' +
        '<div style="font-size:24px;color:#d500ff">→</div>' +
        '<div><p class="mono" style="font-size:11px;color:#d500ff">MAPA 3×3</p>' + grid(out, "sim-grid-out") + '</div></div>';
      host.querySelector("#sim-stats").innerHTML = readout([["Kernel", "3×3"], ["Salida", "3×3"], ["Máx.", Math.max.apply(null, out.flat())], ["Mín.", Math.min.apply(null, out.flat())]]);
    }
    host.querySelector("#sim-kernel").addEventListener("change", draw); draw();
  }

  /* ---------- 8. Celdas (anatomía de datos en Excel) ---------- */
  function celdas(host) {
    const cv = canvas(640, 300);
    host.innerHTML = '<div class="lab-panel__head"><h3>Anatomía de celdas</h3><span>Datos, vectores y referencias</span></div>' +
      '<p class="lab-panel__desc">Cada celda es un valor en un sistema de coordenadas: fila, columna y contenido.</p>' +
      '<div id="sim-canvas-host"></div>' +
      '<div class="sim-controls">' + range("sim-row", "Fila", 1, 10, 1, 4) + range("sim-col", "Columna", 1, 10, 1, 3) + '</div>' +
      '<div id="sim-stats"></div>' +
      '<p class="sim-note">En Excel, una celda es la unidad mínima: intersecta una fila y una columna.</p>';
    host.querySelector("#sim-canvas-host").appendChild(cv.c);
    ["sim-row", "sim-col"].forEach(id => host.querySelector("#" + id).addEventListener("input", draw));
    function draw() {
      const r = +host.querySelector("#sim-row").value, c = +host.querySelector("#sim-col").value;
      const W = cv.c._w, H = cv.c._h, pad = 50;
      const CS = 40, gap = 8;
      cv.ctx.fillStyle = "#0e0e12"; cv.ctx.fillRect(0, 0, W, H);
      for (let i = 1; i <= 10; i++) {
        for (let j = 1; j <= 10; j++) {
          const x = pad + (j - 1) * (CS + gap), y = pad + (i - 1) * (CS + gap);
          const active = (i === r && j === c);
          cv.ctx.fillStyle = active ? "#00e5ff" : "#1e1e26";
          cv.ctx.fillRect(x, y, CS, CS);
          cv.ctx.strokeStyle = active ? "#ffffff" : "#3a3a46";
          cv.ctx.lineWidth = active ? 3 : 1;
          cv.ctx.strokeRect(x, y, CS, CS);
          text(cv.ctx, String.fromCharCode(64 + j) + i, x + CS / 2, y + CS / 2 + 5, active ? "#000000" : "#a1a1aa", 12, "center");
        }
      }
      host.querySelector("#sim-stats").innerHTML = readout([["Fila", r], ["Columna", c], ["Celda", String.fromCharCode(64 + c) + r], ["Tipo", "Dato / referencia"]]);
    }
    draw();
  }

  /* ---------- 9. Vectores ---------- */
  function vectores(host) {
    const cv = canvas(640, 300);
    host.innerHTML = '<div class="lab-panel__head"><h3>Vectores</h3><span>Producto punto y magnitud</span></div>' +
      '<p class="lab-panel__desc">Dos vectores en el plano: ajusta sus componentes y observa el producto punto.</p>' +
      '<div id="sim-canvas-host"></div>' +
      '<div class="sim-controls">' +
      range("sim-vx1", "v₁ x", -5, 5, 1, 3) + range("sim-vy1", "v₁ y", -5, 5, 1, 2) +
      range("sim-vx2", "v₂ x", -5, 5, 1, 1) + range("sim-vy2", "v₂ y", -5, 5, 1, 4) +
      '</div><div id="sim-stats"></div>';
    host.querySelector("#sim-canvas-host").appendChild(cv.c);
    ["sim-vx1", "sim-vy1", "sim-vx2", "sim-vy2"].forEach(id => host.querySelector("#" + id).addEventListener("input", draw));
    function draw() {
      const x1 = +host.querySelector("#sim-vx1").value, y1 = +host.querySelector("#sim-vy1").value;
      const x2 = +host.querySelector("#sim-vx2").value, y2 = +host.querySelector("#sim-vy2").value;
      const W = cv.c._w, H = cv.c._h, pad = 60;
      const S = 40;
      cv.ctx.fillStyle = "#0e0e12"; cv.ctx.fillRect(0, 0, W, H);
      axes(cv.ctx, W, H, pad);
      const O = { x: pad, y: H - pad };
      const A = { x: pad + x1 * S, y: H - pad - y1 * S };
      const B = { x: pad + x2 * S, y: H - pad - y2 * S };
      line(cv.ctx, O.x, O.y, A.x, A.y, "#d500ff", 3);
      line(cv.ctx, O.x, O.y, B.x, B.y, "#00e5ff", 3);
      dot(cv.ctx, A.x, A.y, "#d500ff", 6);
      dot(cv.ctx, B.x, B.y, "#00e5ff", 6);
      text(cv.ctx, "v₁", A.x + 8, A.y - 8, "#d500ff", 14);
      text(cv.ctx, "v₂", B.x + 8, B.y - 8, "#00e5ff", 14);
      const dotP = x1 * x2 + y1 * y2;
      const m1 = Math.sqrt(x1 * x1 + y1 * y1), m2 = Math.sqrt(x2 * x2 + y2 * y2);
      host.querySelector("#sim-stats").innerHTML = readout([["v₁·v₂", fmt(dotP, 2)], ["|v₁|", fmt(m1, 2)], ["|v₂|", fmt(m2, 2)], ["Ángulo", fmt(Math.acos(dotP / (m1 * m2 || 1)) * 180 / Math.PI, 1) + "°"]]);
    }
    draw();
  }

  /* ---------- 10. Campana (distribución normal) ---------- */
  function campana(host) {
    const cv = canvas(640, 300);
    host.innerHTML = '<div class="lab-panel__head"><h3>Distribución normal</h3><span>Media y desviación estándar</span></div>' +
      '<p class="lab-panel__desc">Ajusta μ y σ: observa cómo se desplaza y se ensancha o estrecha la campana de Gauss.</p>' +
      '<div id="sim-canvas-host"></div>' +
      '<div class="sim-controls">' + range("sim-mu", "Media μ", -3, 3, 0.1, 0) + range("sim-sigma", "Desv. σ", 0.5, 2, 0.1, 1) + '</div>' +
      '<div id="sim-stats"></div>' +
      '<p class="sim-note">La mayoría de los datos se concentran cerca de la media: base de la estadística descriptiva.</p>';
    host.querySelector("#sim-canvas-host").appendChild(cv.c);
    ["sim-mu", "sim-sigma"].forEach(id => host.querySelector("#" + id).addEventListener("input", draw));
    function pdf(x, mu, sigma) { return (1 / (sigma * Math.sqrt(2 * Math.PI))) * Math.exp(-0.5 * Math.pow((x - mu) / sigma, 2)); }
    function draw() {
      const mu = +host.querySelector("#sim-mu").value, sigma = +host.querySelector("#sim-sigma").value;
      const W = cv.c._w, H = cv.c._h, pad = 50;
      const X = v => pad + (v + 4) * (W - pad * 2) / 8;
      const Y = v => H - pad - v * (H - pad * 1.5) / 0.5;
      cv.ctx.fillStyle = "#0e0e12"; cv.ctx.fillRect(0, 0, W, H);
      axes(cv.ctx, W, H, pad);
      cv.ctx.strokeStyle = "#00e5ff"; cv.ctx.lineWidth = 3;
      cv.ctx.beginPath();
      for (let x = -4; x <= 4; x += 0.05) { const p = X(x), y = Y(pdf(x, mu, sigma)); x === -4 ? cv.ctx.moveTo(p, y) : cv.ctx.lineTo(p, y); }
      cv.ctx.stroke();
      const pMax = pdf(mu, mu, sigma);
      dot(cv.ctx, X(mu), Y(pMax), "#d500ff", 6);
      text(cv.ctx, "μ", X(mu) + 8, Y(pMax) - 10, "#d500ff", 14);
      host.querySelector("#sim-stats").innerHTML = readout([["μ", mu.toFixed(2)], ["σ", sigma.toFixed(2)], ["Pico", fmt(pMax, 3)]]);
    }
    draw();
  }

  /* ---------- 11. Recta (ecuación y=mx+b) ---------- */
  function recta(host) {
    const cv = canvas(640, 300);
    host.innerHTML = '<div class="lab-panel__head"><h3>Ecuación de la recta</h3><span>y = mx + b</span></div>' +
      '<p class="lab-panel__desc">Mueve la pendiente m y el intercepto b: observa cómo cambia la inclinación y el corte con el eje Y.</p>' +
      '<div id="sim-canvas-host"></div>' +
      '<div class="sim-controls">' + range("sim-m", "Pendiente m", -3, 3, 0.1, 1) + range("sim-b", "Intercepto b", -4, 4, 0.5, 0) + '</div>' +
      '<div id="sim-stats"></div>' +
      '<p class="sim-note">La pendiente m indica cuánto crece y por cada unidad que avanza x.</p>';
    host.querySelector("#sim-canvas-host").appendChild(cv.c);
    ["sim-m", "sim-b"].forEach(id => host.querySelector("#" + id).addEventListener("input", draw));
    function draw() {
      const m = +host.querySelector("#sim-m").value, b = +host.querySelector("#sim-b").value;
      const W = cv.c._w, H = cv.c._h, pad = 50;
      const X = v => pad + (v + 4) * (W - pad * 2) / 8;
      const Y = v => H / 2 - v * (H - pad * 1.5) / 8;
      cv.ctx.fillStyle = "#0e0e12"; cv.ctx.fillRect(0, 0, W, H);
      axes(cv.ctx, W, H, pad);
      line(cv.ctx, X(-4), Y(m * -4 + b), X(4), Y(m * 4 + b), "#00e5ff", 3);
      dot(cv.ctx, X(0), Y(b), "#d500ff", 6);
      text(cv.ctx, "b", X(0) + 8, Y(b) - 10, "#d500ff", 14);
      host.querySelector("#sim-stats").innerHTML = readout([["m", m.toFixed(2)], ["b", b.toFixed(2)], ["Ecuación", "y = " + m.toFixed(2) + "x + " + b.toFixed(2)]]);
    }
    draw();
  }

  /* ---------- 12. Matriz (pesos y sesgos por capa) ---------- */
  function matriz(host) {
    const cv = canvas(640, 300);
    host.innerHTML = '<div class="lab-panel__head"><h3>Matriz de pesos</h3><span>W · X + b en una capa</span></div>' +
      '<p class="lab-panel__desc">Cada peso conecta una entrada con una neurona. Ajusta los valores y observa la suma ponderada.</p>' +
      '<div id="sim-canvas-host"></div>' +
      '<div class="sim-controls">' +
      range("sim-w1", "w₁", -2, 2, 0.1, 0.5) + range("sim-w2", "w₂", -2, 2, 0.1, -0.5) +
      range("sim-x1", "x₁", -2, 2, 0.1, 1) + range("sim-x2", "x₂", -2, 2, 0.1, 2) +
      range("sim-b", "Sesgo b", -2, 2, 0.1, 0.3) +
      '</div><div id="sim-stats"></div>';
    host.querySelector("#sim-canvas-host").appendChild(cv.c);
    ["sim-w1", "sim-w2", "sim-x1", "sim-x2", "sim-b"].forEach(id => host.querySelector("#" + id).addEventListener("input", draw));
    function draw() {
      const w1 = +host.querySelector("#sim-w1").value, w2 = +host.querySelector("#sim-w2").value;
      const x1 = +host.querySelector("#sim-x1").value, x2 = +host.querySelector("#sim-x2").value;
      const b = +host.querySelector("#sim-b").value;
      const W = cv.c._w, H = cv.c._h, pad = 60;
      cv.ctx.fillStyle = "#0e0e12"; cv.ctx.fillRect(0, 0, W, H);
      text(cv.ctx, "Entradas:", pad, pad, "#00e5ff", 12);
      text(cv.ctx, "x₁ = " + x1.toFixed(2), pad, pad + 30, "#fafafa", 14);
      text(cv.ctx, "x₂ = " + x2.toFixed(2), pad, pad + 60, "#fafafa", 14);
      text(cv.ctx, "Pesos:", pad + 200, pad, "#00e5ff", 12);
      text(cv.ctx, "w₁ = " + w1.toFixed(2), pad + 200, pad + 30, "#fafafa", 14);
      text(cv.ctx, "w₂ = " + w2.toFixed(2), pad + 200, pad + 60, "#fafafa", 14);
      const z = w1 * x1 + w2 * x2 + b;
      line(cv.ctx, pad + 60, pad + 45, pad + 180, pad + 45, "#d500ff", 2);
      line(cv.ctx, pad + 60, pad + 75, pad + 180, pad + 75, "#d500ff", 2);
      text(cv.ctx, "Σw·x + b = " + fmt(z, 3), pad + 250, pad + 60, "#00e5ff", 14);
      host.querySelector("#sim-stats").innerHTML = readout([["w₁·x₁", fmt(w1 * x1, 3)], ["w₂·x₂", fmt(w2 * x2, 3)], ["+ b", fmt(b, 3)], ["z", fmt(z, 3)]]);
    }
    draw();
  }

  /* ---------- 13. Neurona ---------- */
  function neurona(host) {
    const cv = canvas(640, 300);
    host.innerHTML = '<div class="lab-panel__head"><h3>Neurona artificial</h3><span>Paso forward: σ(Σw·x + b)</span></div>' +
      '<p class="lab-panel__desc">Entradas, pesos y sesgo entran a una neurona con activación sigmoide.</p>' +
      '<div id="sim-canvas-host"></div>' +
      '<div class="sim-controls">' +
      range("sim-w1", "w₁", -2, 2, 0.1, 0.6) + range("sim-w2", "w₂", -2, 2, 0.1, -0.4) +
      range("sim-x1", "x₁", 0, 2, 0.1, 1) + range("sim-x2", "x₂", 0, 2, 0.1, 1) +
      range("sim-b", "Sesgo b", -2, 2, 0.1, 0.1) +
      '</div><div id="sim-stats"></div>';
    host.querySelector("#sim-canvas-host").appendChild(cv.c);
    ["sim-w1", "sim-w2", "sim-x1", "sim-x2", "sim-b"].forEach(id => host.querySelector("#" + id).addEventListener("input", draw));
    function sigmoid(v) { return 1 / (1 + Math.exp(-v)); }
    function draw() {
      const w1 = +host.querySelector("#sim-w1").value, w2 = +host.querySelector("#sim-w2").value;
      const x1 = +host.querySelector("#sim-x1").value, x2 = +host.querySelector("#sim-x2").value;
      const b = +host.querySelector("#sim-b").value;
      const W = cv.c._w, H = cv.c._h, pad = 50;
      const z = w1 * x1 + w2 * x2 + b;
      const a = sigmoid(z);
      cv.ctx.fillStyle = "#0e0e12"; cv.ctx.fillRect(0, 0, W, H);
      text(cv.ctx, "x₁ = " + x1.toFixed(2), pad, pad + 30, "#fafafa", 14);
      text(cv.ctx, "x₂ = " + x2.toFixed(2), pad, pad + 70, "#fafafa", 14);
      dot(cv.ctx, pad + 80, pad + 40, "#00e5ff", 6);
      dot(cv.ctx, pad + 80, pad + 80, "#00e5ff", 6);
      text(cv.ctx, "w₁", pad + 110, pad + 45, "#d500ff", 12);
      text(cv.ctx, "w₂", pad + 110, pad + 85, "#d500ff", 12);
      cv.ctx.beginPath(); cv.ctx.arc(W / 2, H / 2, 40, 0, Math.PI * 2); cv.ctx.strokeStyle = "#00e5ff"; cv.ctx.lineWidth = 3; cv.ctx.stroke();
      text(cv.ctx, "σ", W / 2 - 6, H / 2 + 6, "#00e5ff", 20);
      text(cv.ctx, "Activación σ(z) = " + fmt(a, 3), pad, H - pad - 20, "#d500ff", 16);
      host.querySelector("#sim-stats").innerHTML = readout([["z = Σw·x+b", fmt(z, 3)], ["σ(z)", fmt(a, 3)], ["Salida", fmt(a, 3)]]);
    }
    draw();
  }

  /* ---------- 14. XOR ---------- */
  function xor(host) {
    const cv = canvas(640, 300);
    const pts = [[0, 0, 0], [0, 1, 1], [1, 0, 1], [1, 1, 0]];
    host.innerHTML = '<div class="lab-panel__head"><h3>Problema XOR</h3><span>Una neurona no basta</span></div>' +
      '<p class="lab-panel__desc">Cuatro puntos: (0,0)→0, (0,1)→1, (1,0)→1, (1,1)→0. Una línea recta no los separa.</p>' +
      '<div id="sim-canvas-host"></div>' +
      '<div class="sim-controls">' + range("sim-w1", "w₁", -3, 3, 0.1, 1) + range("sim-w2", "w₂", -3, 3, 0.1, -1) + range("sim-b", "Sesgo b", -3, 3, 0.1, -0.5) + '</div>' +
      '<div id="sim-stats"></div>' +
      '<p class="sim-note">XOR no es linealmente separable: necesitas al menos una capa oculta.</p>';
    host.querySelector("#sim-canvas-host").appendChild(cv.c);
    ["sim-w1", "sim-w2", "sim-b"].forEach(id => host.querySelector("#" + id).addEventListener("input", draw));
    function draw() {
      const w1 = +host.querySelector("#sim-w1").value, w2 = +host.querySelector("#sim-w2").value, b = +host.querySelector("#sim-b").value;
      const W = cv.c._w, H = cv.c._h, pad = 60;
      const S = 120;
      cv.ctx.fillStyle = "#0e0e12"; cv.ctx.fillRect(0, 0, W, H);
      axes(cv.ctx, W, H, pad);
      const X = v => pad + v * S;
      const Y = v => H - pad - v * S;
      pts.forEach(([x, y, label]) => {
        const z = w1 * x + w2 * y + b;
        const pred = z > 0 ? 1 : 0;
        const correct = pred === label;
        cv.ctx.fillStyle = correct ? (label === 1 ? "#00e5ff" : "#fafafa") : "#ff6b6b";
        cv.ctx.beginPath(); cv.ctx.arc(X(x), Y(y), 14, 0, Math.PI * 2); cv.ctx.fill();
        cv.ctx.strokeStyle = "#ffffff"; cv.ctx.lineWidth = 2; cv.ctx.stroke();
        text(cv.ctx, label, X(x), Y(y) + 5, "#000000", 12, "center");
      });
      line(cv.ctx, X(-0.5), Y(w1 * -0.5 + b > 0 ? 1 : 0), X(1.5), Y(w1 * 1.5 + b > 0 ? 1 : 0), "#d500ff", 3);
      host.querySelector("#sim-stats").innerHTML = readout([["w₁", fmt(w1, 2)], ["w₂", fmt(w2, 2)], ["b", fmt(b, 2)], ["Separable", "No (capa oculta requerida)"]]);
    }
    draw();
  }

  /* ---------- 15. Backprop ---------- */
  function backprop(host) {
    const cv = canvas(640, 300);
    host.innerHTML = '<div class="lab-panel__head"><h3>Retropropagación</h3><span>Cálculo de sensibilidades</span></div>' +
      '<p class="lab-panel__desc">El error viaja hacia atrás desde la salida hasta los pesos de entrada.</p>' +
      '<div id="sim-canvas-host"></div>' +
      '<div class="sim-controls">' + range("sim-error", "Error de salida", 0, 1, 0.1, 0.5) + range("sim-lr", "Tasa α", 0.01, 0.5, 0.01, 0.1) + '</div>' +
      '<div id="sim-stats"></div>' +
      '<p class="sim-note">Cada peso se ajusta proporcionalmente a su contribución al error final.</p>';
    host.querySelector("#sim-canvas-host").appendChild(cv.c);
    ["sim-error", "sim-lr"].forEach(id => host.querySelector("#" + id).addEventListener("input", draw));
    function draw() {
      const err = +host.querySelector("#sim-error").value, lr = +host.querySelector("#sim-lr").value;
      const W = cv.c._w, H = cv.c._h, pad = 50;
      cv.ctx.fillStyle = "#0e0e12"; cv.ctx.fillRect(0, 0, W, H);
      text(cv.ctx, "Entrada", pad, pad + 30, "#00e5ff", 12);
      text(cv.ctx, "Oculta", pad + 200, pad + 30, "#00e5ff", 12);
      text(cv.ctx, "Salida", pad + 400, pad + 30, "#00e5ff", 12);
      for (let i = 0; i < 2; i++) for (let j = 0; j < 3; j++) line(cv.ctx, pad + 60, pad + 60 + i * 40, pad + 220, pad + 50 + j * 40, "#d500ff", 1);
      for (let j = 0; j < 3; j++) line(cv.ctx, pad + 260, pad + 50 + j * 40, pad + 420, pad + 90, "#d500ff", 1);
      dot(cv.ctx, pad + 60, pad + 60, "#fafafa", 6);
      dot(cv.ctx, pad + 60, pad + 100, "#fafafa", 6);
      dot(cv.ctx, pad + 220, pad + 50, "#fafafa", 6);
      dot(cv.ctx, pad + 220, pad + 90, "#fafafa", 6);
      dot(cv.ctx, pad + 220, pad + 130, "#fafafa", 6);
      dot(cv.ctx, pad + 420, pad + 90, "#d500ff", 8);
      text(cv.ctx, "δ = " + fmt(err, 3), pad + 440, pad + 95, "#d500ff", 12);
      text(cv.ctx, "Δw = α·δ = " + fmt(lr * err, 3), pad, H - pad - 20, "#00e5ff", 14);
      host.querySelector("#sim-stats").innerHTML = readout([["Error", fmt(err, 3)], ["α", fmt(lr, 3)], ["Δw", fmt(lr * err, 3)]]);
    }
    draw();
  }

  /* ---------- 16. Excel a Python ---------- */
  function xlsPython(host) {
    const cv = canvas(640, 300);
    host.innerHTML = '<div class="lab-panel__head"><h3>Excel → Python</h3><span>Equivalencia de operaciones</span></div>' +
      '<p class="lab-panel__desc">Una operación en Excel y su equivalente en código Python (NumPy/Pandas).</p>' +
      '<div id="sim-canvas-host"></div>' +
      '<div class="sim-controls">' +
      '<select id="sim-op" class="inline-form__input">' +
      '<option value="suma">SUMA → sum()</option>' +
      '<option value="promedio">PROMEDIO → mean()</option>' +
      '<option value="buscarv">BUSCARV → merge()</option>' +
      '<option value="tabla_dinamica">Tabla dinámica → pivot_table()</option>' +
      '</select>' +
      '</div><div id="sim-stats"></div>';
    host.querySelector("#sim-canvas-host").appendChild(cv.c);
    const excel = document.createElement("div"); excel.className = "sim-grid-img";
    const python = document.createElement("div"); python.className = "sim-grid-img";
    host.querySelector("#sim-canvas-host").appendChild(excel);
    host.querySelector("#sim-canvas-host").appendChild(python);
    function draw() {
      const op = host.querySelector("#sim-op").value;
      const W = cv.c._w, H = cv.c._h;
      cv.ctx.fillStyle = "#0e0e12"; cv.ctx.fillRect(0, 0, W, H);
      let ex = "", py = "";
      if (op === "suma") { ex = "=SUMA(A1:A5)"; py = "df['A'].sum()"; }
      else if (op === "promedio") { ex = "=PROMEDIO(A1:A5)"; py = "df['A'].mean()"; }
      else if (op === "buscarv") { ex = "=BUSCARV(A2, tabla, 2, FALSO)"; py = "df.merge(tabla, on='id')"; }
      else { ex = "Tabla dinámica"; py = "df.pivot_table(index='cat', values='val', aggfunc='sum')"; }
      text(cv.ctx, "Excel", 50, 60, "#00e5ff", 14);
      text(cv.ctx, ex, 50, 100, "#fafafa", 16);
      text(cv.ctx, "Python", W - 150, 60, "#d500ff", 14);
      text(cv.ctx, py, W - 150, 100, "#fafafa", 16);
      line(cv.ctx, 140, 80, W - 160, 80, "#00e5ff", 2);
      host.querySelector("#sim-stats").innerHTML = readout([["Operación", op], ["Equivalencia", "1:1"]]);
    }
    host.querySelector("#sim-op").addEventListener("change", draw);
    draw();
  }

  /* ---------- 17. RNN ---------- */
  function rnn(host) {
    const cv = canvas(640, 300);
    host.innerHTML = '<div class="lab-panel__head"><h3>Red Recurrente (RNN)</h3><span>Memoria sobre secuencias</span></div>' +
      '<p class="lab-panel__desc">Una RNN mantiene un estado oculto que se actualiza en cada paso de una secuencia.</p>' +
      '<div id="sim-canvas-host"></div>' +
      '<div class="sim-controls">' + range("sim-w", "Peso recurrente w", -1, 1, 0.1, 0.5) + range("sim-steps", "Pasos", 1, 10, 1, 5) + '</div>' +
      '<div id="sim-stats"></div>' +
      '<p class="sim-note">El estado oculto actúa como memoria: información del pasado afecta el presente.</p>';
    host.querySelector("#sim-canvas-host").appendChild(cv.c);
    ["sim-w", "sim-steps"].forEach(id => host.querySelector("#" + id).addEventListener("input", draw));
    function draw() {
      const w = +host.querySelector("#sim-w").value, steps = +host.querySelector("#sim-steps").value;
      const W = cv.c._w, H = cv.c._h, pad = 50;
      cv.ctx.fillStyle = "#0e0e12"; cv.ctx.fillRect(0, 0, W, H);
      axes(cv.ctx, W, H, pad);
      let h = 0;
      const xs = [];
      for (let i = 0; i < steps; i++) {
        h = Math.tanh(w * h + 1);
        xs.push(h);
        const x = pad + i * (W - pad * 2) / steps;
        const y = H / 2 - h * (H - pad * 1.5) / 2;
        dot(cv.ctx, x, y, "#00e5ff", 6);
        if (i > 0) line(cv.ctx, xs_x(i-1), xs_y(i-1), x, y, "#d500ff", 2);
        function xs_x(i) { return pad + i * (W - pad * 2) / steps; }
        function xs_y(i) { return H / 2 - xs[i] * (H - pad * 1.5) / 2; }
      }
      host.querySelector("#sim-stats").innerHTML = readout([["w", fmt(w, 2)], ["Pasos", steps], ["h final", fmt(h, 3)]]);
    }
    draw();
  }

  /* ---------- 18. Atención ---------- */
  function atencion(host) {
    const cv = canvas(640, 300);
    host.innerHTML = '<div class="lab-panel__head"><h3>Mecanismo de Atención</h3><span>Pondera qué partes son relevantes</span></div>' +
      '<p class="lab-panel__desc">Cada palabra recibe un peso de atención respecto a una consulta (query).</p>' +
      '<div id="sim-canvas-host"></div>' +
      '<div class="sim-controls">' + range("sim-q", "Consulta (query)", 0, 10, 1, 5) + '</div>' +
      '<div id="sim-stats"></div>' +
      '<p class="sim-note">La atención asigna mayor peso a los elementos más relevantes para la consulta.</p>';
    host.querySelector("#sim-canvas-host").appendChild(cv.c);
    ["sim-q"].forEach(id => host.querySelector("#" + id).addEventListener("input", draw));
    function draw() {
      const q = +host.querySelector("#sim-q").value;
      const W = cv.c._w, H = cv.c._h, pad = 60;
      const keys = [1, 3, 5, 7, 9];
      const vals = [2, 4, 6, 8, 10];
      cv.ctx.fillStyle = "#0e0e12"; cv.ctx.fillRect(0, 0, W, H);
      axes(cv.ctx, W, H, pad);
      const X = v => pad + v * (W - pad * 2) / 10;
      const Y = v => H - pad - v * (H - pad * 2) / 10;
      const weights = keys.map(k => Math.exp(-Math.pow(k - q, 2) / 4));
      const sumW = weights.reduce((a, b) => a + b, 0);
      const normW = weights.map(w => w / sumW);
      keys.forEach((k, i) => {
        const c = normW[i] > 0.3 ? "#00e5ff" : "#4a4a55";
        dot(cv.ctx, X(k), Y(vals[i]), c, 8);
        text(cv.ctx, fmt(normW[i], 2), X(k) + 10, Y(vals[i]) - 10, c, 12);
        line(cv.ctx, X(q), H / 2, X(k), Y(vals[i]), c, normW[i] * 3);
      });
      dot(cv.ctx, X(q), H / 2, "#d500ff", 10);
      text(cv.ctx, "q=" + q, X(q) + 10, H / 2 - 15, "#d500ff", 14);
      const out = normW.reduce((s, w, i) => s + w * vals[i], 0);
      host.querySelector("#sim-stats").innerHTML = readout([["q", q.toFixed(1)], ["Salida", fmt(out, 2)], ["Pesos", normW.map(w => fmt(w, 2)).join(", ")]]);
    }
    draw();
  }

  /* ---------- 19. Token ---------- */
  function token(host) {
    const cv = canvas(640, 300);
    host.innerHTML = '<div class="lab-panel__head"><h3>Tokenización</h3><span>Texto → tokens → IDs</span></div>' +
      '<p class="lab-panel__desc">Un texto se divide en tokens (subpalabras) y cada token tiene un ID numérico.</p>' +
      '<div id="sim-canvas-host"></div>' +
      '<div class="sim-controls"><input id="sim-text" type="text" value="hola mundo" style="width:260px;padding:6px;border-radius:4px;border:1px solid #3a3a46;background:#1e1e26;color:#fafafa;"></div>' +
      '<div id="sim-stats"></div>';
    host.querySelector("#sim-canvas-host").appendChild(cv.c);
    const textInput = host.querySelector("#sim-text");
    function draw() {
      const txt = textInput.value || "hola";
      const tokens = txt.split(/\s+/);
      const W = cv.c._w, H = cv.c._h, pad = 50;
      cv.ctx.fillStyle = "#0e0e12"; cv.ctx.fillRect(0, 0, W, H);
      text(cv.ctx, "Texto: \"" + txt + "\"", pad, pad + 30, "#00e5ff", 14);
      let y = pad + 70;
      tokens.forEach((t, i) => {
        const id = i + 1;
        cv.ctx.fillStyle = "#00e5ff";
        cv.ctx.fillRect(pad, y, 60, 30);
        cv.ctx.strokeStyle = "#ffffff"; cv.ctx.lineWidth = 1; cv.ctx.strokeRect(pad, y, 60, 30);
        text(cv.ctx, t, pad + 30, y + 20, "#000000", 12, "center");
        text(cv.ctx, "ID:" + id, pad + 70, y + 20, "#d500ff", 12);
        y += 40;
      });
      host.querySelector("#sim-stats").innerHTML = readout([["Tokens", tokens.length], ["Texto", txt.length + " chars"]]);
    }
    textInput.addEventListener("input", draw);
    draw();
  }

  /* ---------- 20. Embeddings ---------- */
  function embeddings(host) {
    const cv = canvas(640, 300);
    const words = ["rey", "reina", "hombre", "mujer", "perro", "gato"];
    const vecs = [[2, 3], [2, 3.2], [1, 1], [1, 1.2], [5, 1], [5.2, 1.2]];
    host.innerHTML = '<div class="lab-panel__head"><h3>Embeddings semánticos</h3><span>Palabras como vectores</span></div>' +
      '<p class="lab-panel__desc">Palabras con significado similar están cerca en el espacio vectorial.</p>' +
      '<div id="sim-canvas-host"></div>' +
      '<div id="sim-stats"></div>' +
      '<p class="sim-note">Distancia euclidiana pequeña = significado similar.</p>';
    host.querySelector("#sim-canvas-host").appendChild(cv.c);
    function draw() {
      const W = cv.c._w, H = cv.c._h, pad = 50;
      const S = 40;
      cv.ctx.fillStyle = "#0e0e12"; cv.ctx.fillRect(0, 0, W, H);
      axes(cv.ctx, W, H, pad);
      const X = v => pad + v * S;
      const Y = v => H - pad - v * S;
      words.forEach((w, i) => {
        const [x, y] = vecs[i];
        dot(cv.ctx, X(x), Y(y), "#00e5ff", 6);
        text(cv.ctx, w, X(x) + 8, Y(y) - 8, "#fafafa", 11);
      });
      host.querySelector("#sim-stats").innerHTML = readout([["Palabras", words.length], ["Dimensiones", "2"], ["Tipo", "Semántico"]]);
    }
    draw();
  }

  /* ---------- 21. RAG ---------- */
  function rag(host) {
    const cv = canvas(640, 300);
    host.innerHTML = '<div class="lab-panel__head"><h3>RAG (Retrieval-Augmented Generation)</h3><span>Recuperar + Generar</span></div>' +
      '<p class="lab-panel__desc">1) Busca documentos relevantes. 2) Los usa como contexto para generar la respuesta.</p>' +
      '<div id="sim-canvas-host"></div>' +
      '<div class="sim-controls">' + range("sim-q", "Consulta", 0, 10, 1, 5) + '</div>' +
      '<div id="sim-stats"></div>' +
      '<p class="sim-note">El modelo lee los documentos recuperados antes de responder.</p>';
    host.querySelector("#sim-canvas-host").appendChild(cv.c);
    ["sim-q"].forEach(id => host.querySelector("#" + id).addEventListener("input", draw));
    function draw() {
      const q = +host.querySelector("#sim-q").value;
      const W = cv.c._w, H = cv.c._h, pad = 50;
      const docs = [1, 4, 7];
      cv.ctx.fillStyle = "#0e0e12"; cv.ctx.fillRect(0, 0, W, H);
      text(cv.ctx, "Consulta: " + q, pad, pad + 30, "#d500ff", 14);
      docs.forEach((d, i) => {
        const dist = Math.abs(d - q);
        const rel = Math.exp(-dist / 2);
        const c = rel > 0.5 ? "#00e5ff" : "#4a4a55";
        dot(cv.ctx, pad + d * 30, H - pad - rel * 80, c, 8);
        text(cv.ctx, "Doc " + (i + 1), pad + d * 30 - 15, H - pad - rel * 80 - 10, c, 11);
        line(cv.ctx, pad + q * 30, H - pad, pad + d * 30, H - pad - rel * 80, c, rel * 2);
      });
      dot(cv.ctx, pad + q * 30, H - pad, "#d500ff", 10);
      host.querySelector("#sim-stats").innerHTML = readout([["Consulta", q.toFixed(1)], ["Docs", docs.length], ["Etapa", "Recuperar → Generar"]]);
    }
    draw();
  }

  /* ---------- 22. Agente ---------- */
  function agente(host) {
    const cv = canvas(640, 300);
    host.innerHTML = '<div class="lab-panel__head"><h3>Agente IA</h3><span>Ciclo: Percibir → Pensar → Actuar</span></div>' +
      '<p class="lab-panel__desc">Un agente observa el entorno, decide una acción y recibe retroalimentación.</p>' +
      '<div id="sim-canvas-host"></div>' +
      '<div class="sim-actions"><button class="ui-btn ui-btn--primary ui-btn--cut" id="sim-step" type="button">Siguiente paso</button></div>' +
      '<div id="sim-stats"></div>' +
      '<p class="sim-note">Cada ciclo: el agente percibe, razona y actúa sobre el entorno.</p>';
    host.querySelector("#sim-canvas-host").appendChild(cv.c);
    let step = 0;
    const phases = ["Percibir", "Pensar", "Actuar", "Aprender"];
    function draw() {
      const W = cv.c._w, H = cv.c._h, pad = 50;
      cv.ctx.fillStyle = "#0e0e12"; cv.ctx.fillRect(0, 0, W, H);
      text(cv.ctx, "Ciclo " + (step % 4 + 1), pad, pad + 30, "#00e5ff", 14);
      phases.forEach((p, i) => {
        const active = i === (step % 4);
        dot(cv.ctx, pad + 100 + i * 120, H / 2, active ? "#d500ff" : "#4a4a55", active ? 10 : 6);
        text(cv.ctx, p, pad + 100 + i * 120, H / 2 + 30, active ? "#d500ff" : "#a1a1aa", 12, "center");
        if (i < 3) line(cv.ctx, pad + 110 + i * 120, H / 2, pad + 210 + i * 120, H / 2, "#71717a", 2);
      });
      host.querySelector("#sim-stats").innerHTML = readout([["Fase", phases[step % 4]], ["Ciclo", step % 4 + 1], ["Estado", "Activo"]]);
    }
    host.querySelector("#sim-step").addEventListener("click", () => { step++; draw(); });
    draw();
  }

  /* ---------- 23. Drift ---------- */
  function drift(host) {
    const cv = canvas(640, 300);
    host.innerHTML = '<div class="lab-panel__head"><h3>Deriva de datos (Data Drift)</h3><span>Distribución cambia con el tiempo</span></div>' +
      '<p class="lab-panel__desc">Los datos de entrenamiento y los datos reales divergen, degradando el modelo.</p>' +
      '<div id="sim-canvas-host"></div>' +
      '<div class="sim-controls">' + range("sim-t", "Tiempo t", 0, 10, 0.1, 0) + '</div>' +
      '<div id="sim-stats"></div>' +
      '<p class="sim-note">Con el drift, el modelo entrenado con datos viejos deja de ser preciso.</p>';
    host.querySelector("#sim-canvas-host").appendChild(cv.c);
    ["sim-t"].forEach(id => host.querySelector("#" + id).addEventListener("input", draw));
    function draw() {
      const t = +host.querySelector("#sim-t").value;
      const W = cv.c._w, H = cv.c._h, pad = 50;
      const X = v => pad + v * (W - pad * 2) / 10;
      const Y = v => H - pad - v * (H - pad * 1.5) / 4;
      cv.ctx.fillStyle = "#0e0e12"; cv.ctx.fillRect(0, 0, W, H);
      axes(cv.ctx, W, H, pad);
      // Train distribution (fixed at 3)
      for (let x = -2; x <= 8; x += 0.05) {
        const y = Math.exp(-Math.pow(x - 3, 2) / 2);
        cv.ctx.fillStyle = "#4a4a55";
        cv.ctx.fillRect(X(x), Y(0), 3, Y(y));
      }
      // Current distribution (moves with t)
      const center = 3 + t / 2;
      cv.ctx.strokeStyle = "#00e5ff"; cv.ctx.lineWidth = 3;
      cv.ctx.beginPath();
      for (let x = -2; x <= 8; x += 0.05) {
        const y = Math.exp(-Math.pow(x - center, 2) / 2);
        const p = X(x), yy = Y(y);
        x === -2 ? cv.ctx.moveTo(p, yy) : cv.ctx.lineTo(p, yy);
      }
      cv.ctx.stroke();
      dot(cv.ctx, X(center), Y(0.5), "#d500ff", 6);
      text(cv.ctx, "Centro: " + fmt(center, 2), X(center) + 8, Y(0.5) - 10, "#d500ff", 12);
      host.querySelector("#sim-stats").innerHTML = readout([["t", fmt(t, 1)], ["Centro train", "3.0"], ["Centro actual", fmt(center, 2)]]);
    }
    draw();
  }

  window.SIMULATIONS = [
    { id: "regresion", title: "Regresión lineal", tag: "NIVEL 02", desc: "Mueve pendiente y sesgo: la recta y el error cambian en vivo.", init: regresion },
    { id: "gradiente", title: "Descenso del gradiente", tag: "NIVEL 02", desc: "30 épocas visibles con tasa de aprendizaje ajustable.", init: gradiente },
    { id: "confusion", title: "Matriz de confusión", tag: "NIVEL 02", desc: "De cuatro celdas a accuracy, precision, recall y F1.", init: confusion },
    { id: "activaciones", title: "Funciones de activación", tag: "NIVEL 03", desc: "Compara sigmoide, tanh y ReLU con un control de z.", init: activaciones },
    { id: "temperatura", title: "Temperatura y tokens", tag: "NIVEL 07", desc: "Cómo la temperatura cambia la probabilidad del siguiente token.", init: temperatura },
    { id: "kmeans", title: "K-Means", tag: "NIVEL 02", desc: "Itera centros de grupo y observa la convergencia.", init: kmeans },
    { id: "convolucion", title: "Convolución", tag: "NIVEL 06", desc: "Desliza kernels sobre una imagen de 5×5.", init: convolucion },
    { id: "celdas", title: "Anatomía de celdas", tag: "NIVEL 01", desc: "Fila, columna y contenido: la unidad mínima de Excel.", init: celdas },
    { id: "vectores", title: "Vectores", tag: "NIVEL 01", desc: "Producto punto y magnitud de dos vectores en el plano.", init: vectores },
    { id: "campana", title: "Distribución normal", tag: "NIVEL 01", desc: "Media μ y desviación σ: campana de Gauss.", init: campana },
    { id: "recta", title: "Ecuación de la recta", tag: "NIVEL 01", desc: "Pendiente m e intercepto b: y = mx + b.", init: recta },
    { id: "matriz", title: "Matriz de pesos", tag: "NIVEL 02", desc: "Suma ponderada W·X + b en una capa.", init: matriz },
    { id: "neurona", title: "Neurona artificial", tag: "NIVEL 03", desc: "Paso forward con activación sigmoide.", init: neurona },
    { id: "xor", title: "Problema XOR", tag: "NIVEL 03", desc: "No es linealmente separable; requiere capa oculta.", init: xor },
    { id: "backprop", title: "Retropropagación", tag: "NIVEL 03", desc: "El error viaja hacia atrás ajustando pesos.", init: backprop },
    { id: "xls-python", title: "Excel → Python", tag: "NIVEL 04", desc: "Equivalencia de operaciones entre Excel y código.", init: xlsPython },
    { id: "cnn", title: "Convolución (CNN)", tag: "NIVEL 06", desc: "Desliza kernels sobre una imagen de 5×5.", init: convolucion },
    { id: "rnn", title: "Red Recurrente (RNN)", tag: "NIVEL 05", desc: "Estado oculto como memoria sobre secuencias.", init: rnn },
    { id: "atencion", title: "Mecanismo de Atención", tag: "NIVEL 05", desc: "Pondera qué partes son relevantes para la consulta.", init: atencion },
    { id: "token", title: "Tokenización", tag: "NIVEL 04", desc: "Texto dividido en tokens con IDs numéricos.", init: token },
    { id: "embeddings", title: "Embeddings semánticos", tag: "NIVEL 04", desc: "Palabras como vectores en espacio de significado.", init: embeddings },
    { id: "rag", title: "RAG", tag: "NIVEL 07", desc: "Recupera documentos y los usa como contexto para generar.", init: rag },
    { id: "agente", title: "Agente IA", tag: "NIVEL 08", desc: "Ciclo: Percibir → Pensar → Actuar → Aprender.", init: agente },
    { id: "drift", title: "Deriva de datos", tag: "NIVEL 07", desc: "Distribución cambia con el tiempo; degrada el modelo.", init: drift }
  ];

  window.SIM_FOR_VISUAL = {
    celdas: "celdas", vectores: "vectores", campana: "campana", recta: "recta", matriz: "matriz",
    gradiente: "gradiente", confusion: "confusion", neurona: "neurona", activaciones: "activaciones", xor: "xor",
    backprop: "backprop", "xls-python": "xls-python", cnn: "cnn", rnn: "rnn", atencion: "atencion",
    temperatura: "temperatura", token: "token", embeddings: "embeddings", rag: "rag", agente: "agente", drift: "drift", kmeans: "kmeans"
  };
})();
