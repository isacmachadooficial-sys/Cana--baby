const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
const falhas = new Set();

/* Carrega a foto; se falhar, usa a ilustração local. Nunca fica espaço vazio. */
function carregar(img) {
  const k = img.dataset.foto, f = FOTOS[k], w = +img.dataset.w || 700;
  const selo = document.createElement("span");
  selo.className = "selo"; selo.textContent = "Imagem ilustrativa";
  if (!f.real && w > 500) img.after(selo);
  img.alt = f.alt; img.decoding = "async";
  img.onerror = () => { img.onerror = null; falhas.add(k); img.removeAttribute("srcset"); img.src = `midia/reserva/${k}.svg`; };
  if (f.src.startsWith("http")) {
    img.sizes = w > 1000 ? "100vw" : "(max-width:720px) 100vw, 33vw";
    img.srcset = [w / 2, w, w * 1.5].map(n => `${f.src}&w=${Math.round(n)} ${Math.round(n)}w`).join(",");
    img.src = `${f.src}&w=${w}`;
  } else img.src = f.src;
}
const foto = (k, w, tag = "span") => `<${tag} class="foto"><img data-foto="${k}" data-w="${w}" loading="lazy"></${tag}>`;

$("#cats").innerHTML = CATEGORIAS.map(([k, n]) => `<button data-cat="${k}">${foto(k, 400)}${n}</button>`).join("");
$("#chips").innerHTML = [["", "Todos"], ...CATEGORIAS].map(([k, n]) => `<button data-cat="${k}" aria-pressed="${!k}">${n}</button>`).join("");
function vitrine(cat) {
  $("#lista").innerHTML = PRODUTOS.filter(p => !cat || p[0] === cat).map(([c, n, d, preco, novo]) =>
    `<article class="produto">${foto(c, 700, "figure")}<div>${novo ? '<span class="novo">Novidade</span>' : ""}<h3>${n}</h3><p>${d}</p><span class="preco">R$ ${preco}<small>demonstrativo</small></span><button class="btn" data-wa="Olá! Tenho interesse em: ${n}. Pode me informar preço e disponibilidade?">Tenho interesse</button></div></article>`).join("");
  $$("#lista img").forEach(carregar);
  $$("#chips button").forEach(b => b.setAttribute("aria-pressed", b.dataset.cat === cat));
}
$("#galeria").innerHTML = ["bebe", "roupas", "quarto", "brinquedos"].map(k => `<button data-zoom aria-label="Ampliar foto">${foto(k, 500)}</button>`).join("");
$$("img[data-foto]").forEach(carregar);
vitrine("");

$("#selos").innerHTML = [CONFIG.parcelamento, CONFIG.entrega].map(t => `<li>${t}</li>`).join("");
$("#pag").textContent = CONFIG.pagamentos;
$("#deps").innerHTML = CONFIG.avaliacoes.map(([n, t]) => `<blockquote><p>${t}</p><cite>${n}</cite></blockquote>`).join("");
$("#fotosLoja").innerHTML = CONFIG.fotosDaLoja.map(([src, alt]) => `<figure class="foto" style="aspect-ratio:1"><img src="${src}" alt="${alt}" loading="lazy" onerror="this.parentElement.remove()"></figure>`).join("");
if (CONFIG.instagram) Object.assign($("#insta"), { href: CONFIG.instagram, target: "_blank", rel: "noopener", textContent: "Instagram" });
if (CONFIG.youtubeId) $("#midiaEspecial").innerHTML = `<iframe src="https://www.youtube-nocookie.com/embed/${CONFIG.youtubeId}" title="Vídeo da Canaã Baby" loading="lazy" allow="encrypted-media; picture-in-picture" allowfullscreen></iframe>`;

let tempo;
function avisar(html, ms) { const a = $("#aviso"); a.innerHTML = html; a.hidden = false; clearTimeout(tempo); if (ms) tempo = setTimeout(() => a.hidden = true, ms); }
const nav = $("#nav"), menu = $("#menu");
function abrirMenu(v) { nav.classList.toggle("on", v); menu.setAttribute("aria-expanded", v); menu.textContent = v ? "Fechar" : "Menu"; }
menu.onclick = () => abrirMenu(!nav.classList.contains("on"));
addEventListener("keydown", e => e.key === "Escape" && abrirMenu(false));
document.addEventListener("click", e => {
  const t = e.target.closest("[data-wa],[data-cat],[data-zoom],nav a");
  if (!t) return;
  if (t.matches("nav a")) abrirMenu(false);
  if (t.dataset.wa) {
    e.preventDefault();
    if (CONFIG.whatsapp) open(`https://wa.me/${CONFIG.whatsapp}?text=${encodeURIComponent(t.dataset.wa)}`, "_blank", "noopener");
    else avisar('WhatsApp ainda não confirmado pela loja. <a href="tel:+554330554101">Ligar para (43) 3055-4101</a>', 6000);
  }
  if (t.dataset.cat !== undefined) { vitrine(t.dataset.cat); if (t.closest("#cats")) $("#vitrine").scrollIntoView(); }
  if (t.hasAttribute("data-zoom")) {
    const o = t.querySelector("img"), z = $("#zoom img");
    z.src = o.currentSrc || o.src; z.alt = o.alt; $("#zoom").showModal();
  }
});

if ("IntersectionObserver" in window) {
  document.documentElement.classList.add("js");
  const io = new IntersectionObserver(es => es.forEach(x => x.isIntersecting && (x.target.classList.add("on"), io.unobserve(x.target))), { threshold: .1 });
  $$(".rev").forEach(el => io.observe(el));
}

/* TESTE DE FOTOS: abra index.html#teste */
if (location.hash === "#teste") {
  const lista = Object.entries(FOTOS);
  avisar("Testando as fotos…");
  Promise.all(lista.map(([k, f]) => new Promise(ok => {
    const i = new Image(), fim = v => ok([k, v]);
    i.onload = () => fim(true); i.onerror = () => fim(false); setTimeout(() => fim(false), 15000);
    i.src = f.src.startsWith("http") ? f.src + "&w=200" : f.src;
  }))).then(r => {
    const ruins = r.filter(x => !x[1]).map(x => x[0]);
    avisar(`${r.length - ruins.length} de ${r.length} fotos carregaram.` + (ruins.length ? " Falharam: " + ruins.join(", ") : ""));
  });
}
