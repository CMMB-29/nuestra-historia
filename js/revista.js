/* NOSOTROS — Edición Nº 1 · detalles de revista que necesitan JavaScript.
   Se carga después de app.js y no cambia ninguna función de la página. */
document.addEventListener("DOMContentLoaded", () => {
  // Banda sonora: el disco tiene Lado A y Lado B
  const list = document.querySelector(".tracklist");
  if (list) {
    const items = [...list.children];
    const half = Math.ceil(items.length / 2);
    const label = (side, n) => {
      const li = document.createElement("li");
      li.className = "side-label";
      li.setAttribute("aria-hidden", "true");
      li.innerHTML = `Lado ${side} <small>${n} canciones</small>`;
      return li;
    };
    items.forEach((li, i) => {
      const num = li.querySelector(".tr-num");
      if (num) num.textContent = (i < half ? "A" : "B") + ((i % half) + 1);
    });
    list.insertBefore(label("A", half), items[0]);
    if (items[half]) list.insertBefore(label("B", items.length - half), items[half]);
    // en computadora: una columna por lado (título del lado + sus canciones)
    list.style.setProperty("--rows", Math.max(half, items.length - half) + 1);
  }

  // Fotos en blanco y negro: se revelan a color cuando llegas a ellas
  const toDevelop = document.querySelectorAll(".toc-cover, .moment-card, .secret-photo");
  const develop = (el) => el.classList.add("revelada");
  if (!("IntersectionObserver" in window) || matchMedia("(prefers-reduced-motion: reduce)").matches) {
    toDevelop.forEach(develop);
  } else {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (!e.isIntersecting) return;
        develop(e.target);
        io.unobserve(e.target);
      });
    }, { rootMargin: "0px 0px -18% 0px", threshold: 0.3 });
    toDevelop.forEach((el) => io.observe(el));
  }

  // Botones de arriba: se esconden al bajar para no tapar el texto y vuelven al subir
  const header = document.querySelector("header");
  if (header) {
    let lastY = window.scrollY;
    window.addEventListener("scroll", () => {
      const y = window.scrollY;
      if (document.body.style.position === "fixed") return; // visor de fotos o carta abiertos
      if (y < 160 || y < lastY - 8) header.classList.remove("tuck");
      else if (y > lastY + 8) header.classList.add("tuck");
      lastY = y;
    }, { passive: true });
  }

  // Mapa del cielo: cuadrícula de carta celeste y el nombre de cada estrella
  const svg = document.getElementById("starSvg");
  if (svg) {
    const NS = "http://www.w3.org/2000/svg";
    const el = (tag, attrs, text) => {
      const n = document.createElementNS(NS, tag);
      Object.entries(attrs).forEach(([k, v]) => n.setAttribute(k, v));
      if (text) n.textContent = text;
      return n;
    };
    const g = el("g", { class: "chart-grid", "aria-hidden": "true" });
    const R = 160;
    [55, 110].forEach((r) => g.appendChild(el("circle", { class: "ring dash", cx: 0, cy: 10, r })));
    g.appendChild(el("circle", { class: "rim", cx: 0, cy: 10, r: R }));
    for (let a = 0; a < 360; a += 30) {
      const t = (a * Math.PI) / 180;
      g.appendChild(el("line", { class: "spoke", x1: 0, y1: 10, x2: (Math.cos(t) * R).toFixed(1), y2: (10 + Math.sin(t) * R).toFixed(1) }));
    }
    for (let a = 0; a < 360; a += 5) {
      const t = (a * Math.PI) / 180, len = a % 15 === 0 ? 7 : 3.5;
      g.appendChild(el("line", { class: "tick", x1: (Math.cos(t) * R).toFixed(1), y1: (10 + Math.sin(t) * R).toFixed(1), x2: (Math.cos(t) * (R - len)).toFixed(1), y2: (10 + Math.sin(t) * (R - len)).toFixed(1) }));
    }
    [["N", 0, 10 - R - 12], ["S", 0, 10 + R + 12], ["E", -R - 12, 10], ["O", R + 12, 10]].forEach(([t, x, y]) => g.appendChild(el("text", { class: "cardinal", x, y }, t)));
    [["0h", 0, 10 - 62], ["6h", 62, 10], ["12h", 0, 10 + 62], ["18h", -62, 10]].forEach(([t, x, y]) => g.appendChild(el("text", { x, y }, t)));
    svg.insertBefore(g, svg.firstChild);
    // cada nombre resume el mensaje que guarda esa estrella (CONFIG.starMessages, en el mismo orden)
    const NAMES = ["α Bendición", "β Corazón", "γ Pilar", "δ Orgullo", "ε Equipo", "ζ Mi vida"];
    svg.querySelectorAll(".cstar").forEach((s, i) => {
      // el nombre va hacia el centro de la carta, para que no se corte en los bordes ni choque con la estrella vecina
      const m = /translate\(([-\d.]+)[ ,]+([-\d.]+)\)/.exec(s.getAttribute("transform") || "");
      const x = m ? +m[1] : 0;
      const toLeft = x > 60 || (x >= -60 && x < 0);
      s.appendChild(el("text", { class: "clabel", x: toLeft ? -13 : 13, y: -12, "text-anchor": toLeft ? "end" : "start" }, NAMES[i] || ""));
    });
  }

  // Menú ≡: los capítulos con los nombres y páginas de la revista
  const CH = {
    "#hero": ["Portada", ""], "#reasons": ["¿Por qué tú?", "04"], "#journey": ["Dos caminos", "08"], "#memories": ["Nuestra historia", "12"],
    "#moments": ["Momentos juntos", "16"], "#album": ["Galería", "20"], "#playlist": ["Banda sonora", "24"], "#constellation": ["Mapa del cielo", "30"],
    "#letter": ["Carta del editor", "34"], "#openwhen": ["Correspondencia", "38"], "#trip": ["Destino: Machu Picchu", "42"], "#dreams": ["Pendientes", "48"],
    "#capsule": ["Próximo número", "52"], "#secret": ["Página oculta", "54"], "#proposal": ["Contraportada", "56"]
  };
  const fixMenu = () => {
    const nav = document.querySelector("nav.chapters");
    if (!nav || nav.dataset.revista) return !!nav;
    nav.dataset.revista = "1";
    const kicker = nav.querySelector(".ch-kicker"), title = nav.querySelector(".ch-title");
    if (kicker) kicker.textContent = "Nosotros · Nº 1";
    if (title) title.innerHTML = "En este <em>número</em>";
    nav.querySelectorAll(".ch-list a").forEach((a, i) => {
      const info = CH[a.getAttribute("href")];
      const num = a.querySelector(".ch-num"), name = a.querySelector(".ch-name");
      if (num) num.textContent = String(i).padStart(2, "0");
      if (info && name) name.textContent = info[0];
      if (info && info[1]) {
        const p = document.createElement("span");
        p.className = "ch-page";
        p.textContent = "p. " + info[1];
        name.after(p);
      }
    });
    return true;
  };
  if (!fixMenu()) setTimeout(fixMenu, 0);

  // Índice: cada línea lleva a su capítulo con un desplazamiento suave
  document.querySelectorAll("#indice [data-go]").forEach((a) => {
    a.addEventListener("click", (e) => {
      const t = document.getElementById(a.dataset.go);
      if (!t) return;
      e.preventDefault();
      t.scrollIntoView({ behavior: "smooth", block: "start" });
    });
  });
});
