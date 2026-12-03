/* ===========================================================
   Utilitários Globais — Compartilhados entre páginas
   =========================================================== */

// ===== TOAST NOTIFICATIONS =====
function initToastContainer() {
  if (!document.getElementById('toastContainer')) {
    const container = document.createElement('div');
    container.id = 'toastContainer';
    container.className = 'toast-container';
    document.body.appendChild(container);
  }
}

function showToast(message, type = 'success', duration = 3000) {
  initToastContainer();
  const container = document.getElementById('toastContainer');
  const toast = document.createElement('div');
  toast.className = `toast ${type}`;
  toast.textContent = message;
  container.appendChild(toast);

  if (duration > 0) {
    setTimeout(() => {
      toast.style.animation = 'slideInRight 0.3s ease reverse';
      setTimeout(() => toast.remove(), 300);
    }, duration);
  }
}

// ===== TAILWIND CONFIG (Centralizado - Fluminense) =====
function initTailwindConfig() {
  if (!window.tailwindInitialized) {
    if (typeof tailwind !== 'undefined') {
      tailwind.config = {
        theme: {
          extend: {
            colors: {
              navy: { 950: '#030B18', 900: '#071329', 800: '#0E1F3F', 700: '#152C56', 600: '#1D3B70' },
              azul: { DEFAULT: '#00468C', 600: '#003366', 400: '#0056F3' },
              vermelho: { DEFAULT: '#E31C22', 600: '#B31217', 400: '#FF3B3B' },
              branco: { DEFAULT: '#FFFFFF', 100: '#F1F5F9', 200: '#E2E8F0' },
              ouro: { DEFAULT: '#FFD700', 600: '#CCAC00', 400: '#FFE033' },
              blaugrana: { DEFAULT: '#00468C', 600: '#003366' },
              garnet: { DEFAULT: '#E31C22', 600: '#B31217', 400: '#FF3B3B' },
              gold: { DEFAULT: '#FFD700', 600: '#CCAC00' }
            },
            fontFamily: {
              display: ['Oswald', 'sans-serif'],
              body: ['Inter', 'sans-serif'],
              mono: ['JetBrains Mono', 'monospace'],
            },
          }
        }
      };
    }
    window.tailwindInitialized = true;
  }
}

// ===== ARMAZENAMENTO LOCAL =====
const LocalStorage = {
  set(key, value) {
    try { localStorage.setItem(key, JSON.stringify(value)); return true; }
    catch (error) { console.error('Erro ao salvar dados:', error); return false; }
  },
  get(key, defaultValue = null) {
    try {
      const item = localStorage.getItem(key);
      return item ? JSON.parse(item) : defaultValue;
    } catch (error) { console.error('Erro ao carregar dados:', error); return defaultValue; }
  },
  remove(key) {
    try { localStorage.removeItem(key); return true; }
    catch (error) { console.error('Erro ao remover dados:', error); return false; }
  },
  clear() {
    try { localStorage.clear(); return true; }
    catch (error) { console.error('Erro ao limpar dados:', error); return false; }
  }
};

// 📊 Matriz com os dados atualizados da classificação da Serie A - 2026
const dadosClassificacao = [
  { pos: 1, clube: "Flamengo", slug: "flamengo", pts: 82, pj: 38, vit: 24, e: 10, der: 4, gm: 76, gc: 33, sg: 43, ultimas: ["V", "V", "V", "E", "E"], status: ["campeao", "libertadores_fase_grupos"] },
  { pos: 2, clube: "Palmeiras", slug: "palmeiras", pts: 75, pj: 38, vit: 21, e: 12, der: 5, gm: 65, gc: 30, sg: 35, ultimas: ["V", "E", "V", "D", "E"], status: "libertadores_fase_grupos" },
  { pos: 3, clube: "Cruzeiro", slug: "cruzeiro", pts: 72, pj: 38, vit: 22, e: 6, der: 10, gm: 63, gc: 52, sg: 11, ultimas: ["V", "V", "V", "V", "V"], status: "libertadores_fase_grupos" },
  { pos: 4, clube: "Fluminense", slug: "fluminense", pts: 63, pj: 38, vit: 18, e: 9, der: 11, gm: 58, gc: 45, sg: 13, ultimas: ["V", "V", "V", "D", "D"], status: "libertadores_fase_grupos" },
  { pos: 5, clube: "Bahia", slug: "bahia", pts: 60, pj: 38, vit: 16, e: 12, der: 10, gm: 54, gc: 48, sg: 6, ultimas: ["D", "E", "D", "V", "V"], status: "libertadores_fase_grupos" },
  { pos: 6, clube: "Athletico-PR", slug: "athletico-pr", pts: 58, pj: 38, vit: 16, e: 10, der: 12, gm: 57, gc: 51, sg: 6, ultimas: ["D", "D", "V", "D", "E"], status: "pre_libertadores" },
  { pos: 7, clube: "Santos", slug: "santos", pts: 56, pj: 38, vit: 15, e: 11, der: 12, gm: 58, gc: 53, sg: 5, ultimas: ["D", "V", "D", "V", "V"], status: "pre_libertadores" },
  { pos: 8, clube: "Bragantino", slug: "bragantino", pts: 53, pj: 38, vit: 15, e: 8, der: 15, gm: 48, gc: 43, sg: 5, ultimas: ["V", "D", "V", "D", "V"], status: "sul_americana" },
  { pos: 9, clube: "Vasco da Gama", slug: "vasco", pts: 53, pj: 38, vit: 15, e: 8, der: 15, gm: 52, gc: 52, sg: 0, ultimas: ["V", "V", "D", "V", "V"], status: "sul_americana" },
  { pos: 10, clube: "Atlético-MG", slug: "atletico-mg", pts: 52, pj: 38, vit: 14, e: 10, der: 14, gm: 46, gc: 45, sg: 1, ultimas: ["D", "E", "E", "D", "D"], status: "sul_americana" },
  { pos: 11, clube: "São Paulo", slug: "sao-paulo", pts: 49, pj: 38, vit: 13, e: 10, der: 15, gm: 44, gc: 43, sg: 1, ultimas: ["E", "D", "E", "V", "E"], status: "sul_americana" },
  { pos: 12, clube: "Corinthians", slug: "corinthians", pts: 47, pj: 38, vit: 12, e: 11, der: 15, gm: 47, gc: 44, sg: 3, ultimas: ["E", "V", "E", "V", "V"], status: "sul_americana" },
  { pos: 13, clube: "Coritiba", slug: "coritiba", pts: 47, pj: 38, vit: 12, e: 11, der: 15, gm: 44, gc: 55, sg: -11, ultimas: ["D", "D", "V", "E", "E"], status: "sul_americana" },
  { pos: 14, clube: "Vitória", slug: "vitoria", pts: 44, pj: 38, vit: 12, e: 8, der: 18, gm: 44, gc: 60, sg: -16, ultimas: ["D", "V", "V", "D", "D"], status: "neutro" },
  { pos: 15, clube: "Mirassol", slug: "mirassol", pts: 44, pj: 38, vit: 11, e: 11, der: 16, gm: 42, gc: 50, sg: -8, ultimas: ["V", "E", "D", "V", "D"], status: "neutro" },
  { pos: 16, clube: "Grêmio", slug: "gremio", pts: 44, pj: 38, vit: 11, e: 11, der: 16, gm: 42, gc: 50, sg: -8, ultimas: ["D", "E", "V", "D", "V"], status: "neutro" },
  { pos: 17, clube: "Botafogo", slug: "botafogo", pts: 43, pj: 38, vit: 11, e: 10, der: 17, gm: 48, gc: 64, sg: -16, ultimas: ["V", "D", "E", "D", "D"], status: "rebaixamento" },
  { pos: 18, clube: "Internacional", slug: "internacional", pts: 41, pj: 38, vit: 10, e: 11, der: 17, gm: 44, gc: 52, sg: -8, ultimas: ["V", "D", "D", "V", "D"], status: "rebaixamento" },
  { pos: 19, clube: "Remo", slug: "remo", pts: 32, pj: 38, vit: 7, e: 11, der: 20, gm: 42, gc: 67, sg: -25, ultimas: ["D", "V", "D", "D", "D"], status: "rebaixamento" },
  { pos: 20, clube: "Chapecoense", slug: "chapecoense", pts: 25, pj: 38, vit: 5, e: 10, der: 23, gm: 37, gc: 74, sg: -37, ultimas: ["D", "D", "D", "V", "E"], status: "rebaixamento" }
];

// ===== ZONAS (fonte única de cores e textos: tabela, filtros e legenda) =====
const legendaQualificacaoRebaixamento = {
  campeao:                  { label: "1º: Campeão",                cor: "#FFD700" },
  libertadores_fase_grupos: { label: "1º - 5º: Libertadores (G5)", cor: "#234bc5" },
  pre_libertadores:         { label: "6º - 7º: Pré-Libertadores",  cor: "#447eff" },
  sul_americana:            { label: "8º - 13º: Sul-Americana",    cor: "#358856" },
  neutro:                   { label: "14º - 16º: Neutro",          cor: "#64748b" },
  rebaixamento:             { label: "17º - 20º: Rebaixamento",    cor: "#d93829" }
};

// Clubes por zona / destaque (use sempre o "slug" do time)
const clubesCampeao    = ["flamengo"];
const clubesLiberta    = ["flamengo", "palmeiras", "cruzeiro", "fluminense", "bahia"];
const clubesPreLiberta = ["athletico-pr", "santos"];
const clubesSula       = ["bragantino", "vasco", "atletico-mg", "corinthians", "sao-paulo", "coritiba"];
const clubesNeutro     = ["vitoria", "mirassol", "gremio"];
const clubesRebaixados = ["botafogo", "internacional", "remo", "chapecoense"];

// Sigla, nome e cores de cada zona (a ordem define quem tem prioridade)
const zonasSiglas = [
  { lista: clubesCampeao,    sigla: "👑",     nome: "Campeão",          cor: "#FFD700", texto: "#FFD700" },
  { lista: clubesLiberta,    sigla: "Lib",    nome: "Libertadores",     cor: "#234bc5", texto: "#9db8ff" },
  { lista: clubesPreLiberta, sigla: "PreLib", nome: "Pré Libertadores", cor: "#447eff", texto: "#b3caff" },
  { lista: clubesSula,       sigla: "Sula",   nome: "Sulamericana",     cor: "#358856", texto: "#86dca7" },
  { lista: clubesNeutro,     sigla: "Neu",    nome: "Neutro",           cor: "#64748b", texto: "#cbd5e1" },
  { lista: clubesRebaixados, sigla: "R",      nome: "Rebaixado",        cor: "#d93829", texto: "#ff6b5e" }
];

// Selos que aparecem na frente do time (um para cada lista em que ele estiver)
function badgeZona(slug) {
  return zonasSiglas
    .filter(z => z.lista.includes(slug))
    .map(z => `<span class="text-[10px] font-extrabold px-1.5 py-0.5 rounded border" style="border-color:${z.cor}; background:${z.cor}33; color:${z.texto}" title="${z.nome}">${z.sigla}</span>`)
    .join("");
}

// Define a zona pela POSIÇÃO atual (o simulador reordena a tabela)
function statusPorPosicao(pos) {
  if (pos <= 1) return "campeao";
  if (pos <= 5) return "libertadores_fase_grupos";
  if (pos <= 7) return "pre_libertadores";
  if (pos <= 13) return "sul_americana";
  if (pos <= 16) return "neutro";
  return "rebaixamento";
}

function temStatus(time, statusAlvo) {
  if (Array.isArray(time.status)) {
    return time.status.includes(statusAlvo);
  }
  return time.status === statusAlvo;
}

// Todos que vão para a Libertadores (fase de grupos ou pré)
const timesLibertadores = dadosClassificacao.filter(
  (time) =>
    temStatus(time, "libertadores_fase_grupos") ||
    temStatus(time, "pre_libertadores")
);

// ===== FILTROS POR ZONA =====
let filtroClassificacao = "todos";
let ultimosDadosClassificacao = dadosClassificacao;

const filtrosClassificacao = [
  { id: "campeao",                  label: "👑",                faixa: "1º" },
  { id: "libertadores_fase_grupos", label: "Libertadores - G5", faixa: "1º ao 5º" },
  { id: "pre_libertadores",         label: "Pré-Libertadores",  faixa: "6º e 7º" },
  { id: "sul_americana",            label: "Sul-Americana",     faixa: "8º ao 13º" },
  { id: "neutro",                   label: "Neutro",            faixa: "14º ao 16º" },
  { id: "rebaixamento",             label: "Rebaixamento",      faixa: "17º ao 20º" },
  { id: "todos",                    label: "Ver tudo",          faixa: "" }
];

function renderizarFiltros() {
  const container = document.getElementById("filtros-classificacao");
  if (!container) return;

  container.innerHTML = filtrosClassificacao.map(f => {
    const ativo = f.id === filtroClassificacao;
    const zona = legendaQualificacaoRebaixamento[f.id];
    const base = "inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs sm:text-sm font-medium transition ";
    const tema = f.id === "todos"
      ? "bg-navy-950 text-white border border-gold/40 hover:border-gold "
      : "bg-slate-200 text-navy-950 hover:bg-white ";
    const anel = ativo ? "ring-2 ring-gold ring-offset-2 ring-offset-navy-950" : "";
    const dot = zona ? `<span class="w-2.5 h-2.5 rounded-full inline-block" style="background:${zona.cor}" aria-hidden="true"></span>` : "";
    const faixa = f.faixa ? `<span class="opacity-60 text-[11px]">${f.faixa}</span>` : "";
    return `<button type="button" data-filtro="${f.id}" aria-pressed="${ativo}" class="${base}${tema}${anel}">${dot}<span>${f.label}</span>${faixa}</button>`;
  }).join("");

  container.querySelectorAll("button").forEach(btn => {
    btn.addEventListener("click", () => {
      filtroClassificacao = btn.dataset.filtro;
      renderizarFiltros();
      renderizarTabelaClassificacao(ultimosDadosClassificacao);
    });
  });
}

// 📊 Escudos dos times
const teamLogos = {
  "bahia": "img/bahia.png",
  "vitoria": "img/vitoria.png",
  "flamengo": "img/flamengo.png",
  "palmeiras": "img/palmeiras.png",
  "corinthians": "img/corinthians.png",
  "sao-paulo": "img/sao-paulo.jpg",
  "gremio": "img/gremio.png",
  "internacional": "img/internacional.png",
  "atletico-mg": "img/atletico-mg.png",
  "cruzeiro": "img/cruzeiro.svg",
  "botafogo": "img/botafogo.png",
  "fluminense": "img/fluminense.png",
  "athletico-pr": "img/athletico-pr.png",
  "santos": "img/santos.png",
  "bragantino": "img/bragantino.png",
  "vasco": "img/vasco.png",
  "coritiba": "img/coritiba.png",
  "chapecoense": "img/chapecoense.png",
  "remo": "img/remo.png",
  "mirassol": "img/mirassol.png",
  "o-higgins": "img/o-higgins.png",
  "montevideo-city": "img/montevideo-city.png"
};

function getTeam(slug) {
  // Usa o nome oficial (com acentos) quando o clube existe na tabela
  const clube = dadosClassificacao.find(t => t.slug === slug);
  const name = clube
    ? clube.clube
    : (slug || "").split("-").map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(" ");
  const logo = teamLogos[slug] || 'img/default.png';
  return { name, logo };
}

// O filtro "Libertadores" inclui o campeão (1º ao 5º)
function pertenceAoFiltro(pos, filtro) {
  if (filtro === "todos") return true;
  const status = statusPorPosicao(pos);
  if (filtro === "libertadores_fase_grupos") return status === "campeao" || status === "libertadores_fase_grupos";
  return status === filtro;
}

function renderizarTabelaClassificacao(dados = dadosClassificacao) {
  const tbody = document.getElementById("tabela-corpo");
  if (!tbody) return;

  ultimosDadosClassificacao = dados;
  tbody.innerHTML = "";

  const visiveis = dados.filter(i => pertenceAoFiltro(i.pos, filtroClassificacao));

  visiveis.forEach((item) => {
    const isfluminense = item.slug === "fluminense";
    const teamData = getTeam(item.slug);
    const proximoData = item.proximo ? getTeam(item.proximo) : null;

    const status = statusPorPosicao(item.pos);
    const cor = legendaQualificacaoRebaixamento[status].cor;

    let posBadgeClass = "font-mono px-2 py-0.5 rounded text-xs font-bold text-white border";
    let posBadgeStyle = `background:${cor}55; border-color:${cor};`;
    let trClasses = "hover:bg-navy-800/50 transition-colors ";
    if (status === "rebaixamento") trClasses += "bg-rose-950/20 ";

    if (isfluminense) {
      trClasses = "bg-gradient-to-r from-azul-600/40 via-navy-800 to-vermelho-600/30 font-bold text-white border-l-4 border-gold shadow-lg shadow-blue-900/40 scale-[1.01] transition-transform";
      posBadgeClass = "bg-gold text-navy-950 font-black px-2 py-0.5 rounded text-xs border border-gold shadow";
      posBadgeStyle = "";
    }

    const ultimosHTML = (item.ultimas || []).map(resultado => {
      if (resultado === 'V') {
        return `<span class="w-5 h-5 inline-flex items-center justify-center bg-emerald-500/20 text-emerald-400 border border-emerald-500/40 rounded-full text-[10px] font-extrabold">V</span>`;
      } else if (resultado === 'E') {
        return `<span class="w-5 h-5 inline-flex items-center justify-center bg-slate-500/20 text-slate-300 border border-slate-500/40 rounded-full text-[10px] font-extrabold">E</span>`;
      }
      return `<span class="w-5 h-5 inline-flex items-center justify-center bg-rose-500/20 text-rose-400 border border-rose-500/40 rounded-full text-[10px] font-extrabold">D</span>`;
    }).join(' ');

    let sgClass = "font-mono ";
    if (item.sg > 0) sgClass += isfluminense ? "text-emerald-300 font-bold" : "text-emerald-400 font-medium";
    else if (item.sg < 0) sgClass += "text-rose-400 font-medium";
    else sgClass += "text-slate-400";

    const proximoHTML = proximoData
      ? `<div class="flex items-center justify-center gap-1.5" title="Próximo jogo contra ${proximoData.name}">
          <img src="${proximoData.logo}" alt="Escudo do ${proximoData.name}" class="w-5 h-5 object-contain" onerror="this.onerror=null; this.src='img/default.png';">
          <span class="text-xs text-slate-300 hidden md:inline">${proximoData.name}</span>
        </div>`
      : `<span class="text-slate-500">—</span>`;

    const tr = document.createElement("tr");
    tr.className = trClasses.trim();

    tr.innerHTML = `
      <td class="py-3 px-4"><span class="${posBadgeClass}" style="${posBadgeStyle}">${item.pos}º</span></td>
      <td class="py-3 px-4 flex items-center gap-2.5 font-medium text-slate-200">
        ${badgeZona(item.slug)}
        <img src="${teamData.logo}" alt="Escudo do ${item.clube}" class="w-6 h-6 object-contain shrink-0 drop-shadow" onerror="this.onerror=null; this.src='img/default.png';">
        <span class="${isfluminense ? 'text-white font-black tracking-wide' : ''}">${item.clube}</span>
        ${isfluminense ? '<span class="ml-1 text-[10px] bg-gold/20 text-gold border border-gold/40 px-1.5 py-0.5 rounded font-extrabold uppercase tracking-wider">tricolor</span>' : ''}
      </td>
      <td class="py-3 px-3 text-center font-mono ${isfluminense ? 'text-gold font-black text-lg' : 'font-bold text-white'}">${item.pts}</td>
      <td class="py-3 px-3 text-center ${isfluminense ? 'text-white font-bold' : 'text-slate-300'}">${item.pj}</td>
      <td class="py-3 px-3 text-center ${isfluminense ? 'text-white font-bold' : 'text-slate-300'}">${item.vit}</td>
      <td class="py-3 px-3 text-center ${isfluminense ? 'text-white font-bold' : 'text-slate-300'}">${item.e}</td>
      <td class="py-3 px-3 text-center ${isfluminense ? 'text-white font-bold' : 'text-slate-300'}">${item.der}</td>
      <td class="py-3 px-3 text-center ${isfluminense ? 'text-white font-bold' : 'text-slate-300'}">${item.gm}</td>
      <td class="py-3 px-3 text-center ${isfluminense ? 'text-white font-bold' : 'text-slate-300'}">${item.gc}</td>
      <td class="py-3 px-3 text-center ${sgClass}">${item.sg > 0 ? '+' + item.sg : item.sg}</td>
      <td class="py-3 px-3 text-center">
        <div class="flex items-center justify-center gap-1">${ultimosHTML}</div>
      </td>
      <td class="py-3 px-3 text-center">
        ${proximoHTML}
      </td>
    `;

    tbody.appendChild(tr);
  });

  if (visiveis.length === 0) {
    tbody.innerHTML = `<tr><td colspan="12" class="py-6 text-center text-slate-400">Nenhum clube nesta zona.</td></tr>`;
  }
}

function renderizarLegendaClassificacao() {
  const containerTabela = document.getElementById("tabela-corpo")?.closest('.overflow-x-auto') || document.getElementById("tabela-corpo")?.parentElement;

  if (!containerTabela || document.getElementById("legenda-classificacao")) return;

  const itens = Object.values(legendaQualificacaoRebaixamento).map(l => `
    <div class="flex items-center gap-2">
      <span class="w-3.5 h-3.5 rounded inline-block" style="background:${l.cor}"></span>
      <span>${l.label}</span>
    </div>`).join("");

  const itemCampeao = clubesCampeao.length
    ? `<div class="flex items-center gap-2"><span class="font-extrabold text-[#FFD700]">👑</span><span>- Campeão</span></div>`
    : "";

  const itemLiberta = clubesLiberta.length
    ? `<div class="flex items-center gap-2"><span class="font-extrabold text-[#9db8ff]">Lib</span><span>- Libertadores</span></div>`
    : "";

  const itemPreLiberta = clubesPreLiberta.length
    ? `<div class="flex items-center gap-2"><span class="font-extrabold text-[#b3caff]">PreLib</span><span>- Pré Libertadores</span></div>`
    : "";

  const itemSula = clubesSula.length
    ? `<div class="flex items-center gap-2"><span class="font-extrabold text-[#86dca7]">Sula</span><span>- Sulamericana</span></div>`
    : "";

  const itemNeutro = clubesNeutro.length
    ? `<div class="flex items-center gap-2"><span class="font-extrabold text-[#cbd5e1]">Neu</span><span>- Neutro</span></div>`
    : "";

  const itemRebaixado = clubesRebaixados.length
    ? `<div class="flex items-center gap-2"><span class="font-extrabold text-[#ff6b5e]">R</span><span>- Rebaixado</span></div>`
    : "";

  const legendaHTML = `
    <div id="legenda-classificacao" class="mt-6 p-4 bg-navy-900 border border-navy-800 rounded-xl flex flex-wrap gap-4 text-xs font-medium justify-between items-center text-slate-300">
      ${itens}${itemCampeao}${itemLiberta}${itemPreLiberta}${itemSula}${itemNeutro}${itemRebaixado}
    </div>
  `;

  containerTabela.insertAdjacentHTML('afterend', legendaHTML);
}

// ===== DICIONÁRIO DE PRÓXIMOS CONFRONTOS POR RODADA =====
const proximosJogosPorRodada = {
  38: {
    "remo": "corinthians", "corinthians": "remo",
    "bahia": "atletico-mg", "atletico-mg": "bahia",
    "athletico-pr": "sao-paulo", "sao-paulo": "athletico-pr",
    "gremio": "mirassol", "mirassol": "gremio",
    "cruzeiro": "internacional", "internacional": "cruzeiro",
    "bragantino": "fluminense", "fluminense": "bragantino",
    "palmeiras": "coritiba", "coritiba": "palmeiras",
    "santos": "botafogo", "botafogo": "santos",
    "vasco": "vitoria", "vitoria": "vasco",
    "flamengo": "chapecoense", "chapecoense": "flamengo"
  }
};

function atualizarRodadaTabela(numeroRodada) {
  const mapaConfrontos = proximosJogosPorRodada[numeroRodada];
  if (!mapaConfrontos) return;

  dadosClassificacao.forEach(item => {
    if (mapaConfrontos[item.slug]) item.proximo = mapaConfrontos[item.slug];
  });

  const tabelaAtual = LocalStorage.get("tabela_classificacao", dadosClassificacao);
  renderizarTabelaClassificacao(tabelaAtual);
}

// ===== CALENDÁRIO COMPLETO DAS RODADAS =====
const calendarioRodadas = [
  {
    rodada: 38,
    jogos: [
      { id: "r38_j1", mandante: "remo", visitante: "corinthians", data: "Quarta-feira, 02/12", hora: "21:30", estadio: "Mangueirão" },
      { id: "r38_j2", mandante: "bahia", visitante: "atletico-mg", data: "Quarta-feira, 02/12", hora: "21:30", estadio: "Arena Fonte Nova" },
      { id: "r38_j3", mandante: "athletico-pr", visitante: "sao-paulo", data: "Quarta-feira, 02/12", hora: "21:30", estadio: "Arena da Baixada" },
      { id: "r38_j4", mandante: "gremio", visitante: "mirassol", data: "Quarta-feira, 02/12", hora: "21:30", estadio: "Arena do Grêmio" },
      { id: "r38_j5", mandante: "cruzeiro", visitante: "internacional", data: "Quarta-feira, 02/12", hora: "21:30", estadio: "Mineirão" },
      { id: "r38_j6", mandante: "bragantino", visitante: "fluminense", data: "Quarta-feira, 02/12", hora: "21:30", estadio: "Cícero de Souza Marques" },
      { id: "r38_j7", mandante: "palmeiras", visitante: "coritiba", data: "Quarta-feira, 02/12", hora: "21:30", estadio: "Nubank Parque" },
      { id: "r38_j8", mandante: "santos", visitante: "botafogo", data: "Quarta-feira, 02/12", hora: "21:30", estadio: "Vila Belmiro" },
      { id: "r38_j9", mandante: "vasco", visitante: "vitoria", data: "Quarta-feira, 02/12", hora: "21:30", estadio: "São Januário" },
      { id: "r38_j10", mandante: "flamengo", visitante: "chapecoense", data: "Quarta-feira, 02/12", hora: "21:30", estadio: "Maracanã" }
    ]
  }
];

// Mescla placares salvos (por id do jogo) com o calendário atual,
// assim rodadas novas aparecem mesmo para quem já tem dados salvos.
function carregarJogosSalvos() {
  const salvos = LocalStorage.get("jogos_calendario", []);
  const placares = {};
  (salvos || []).forEach(r => (r.jogos || []).forEach(j => {
    if (j.golsMandante !== undefined || j.golsVisitante !== undefined) {
      placares[j.id] = { golsMandante: j.golsMandante, golsVisitante: j.golsVisitante };
    }
  }));
  return calendarioRodadas.map(r => ({
    ...r,
    jogos: r.jogos.map(j => ({ ...j, ...(placares[j.id] || {}) }))
  }));
}

// ===== SIMULADOR DE CLASSIFICAÇÃO =====
function recalcularClassificacaoComPlacares(jogosAgendados) {
  const tabelaProcessada = dadosClassificacao.map(time => ({ ...time }));

  jogosAgendados.forEach(rodadaObj => {
    (rodadaObj.jogos || []).forEach(jogo => {
      if (
        jogo.golsMandante !== undefined && jogo.golsMandante !== null && jogo.golsMandante !== "" &&
        jogo.golsVisitante !== undefined && jogo.golsVisitante !== null && jogo.golsVisitante !== ""
      ) {
        const gM = parseInt(jogo.golsMandante, 10);
        const gV = parseInt(jogo.golsVisitante, 10);
        if (isNaN(gM) || isNaN(gV)) return;

        const mandante = tabelaProcessada.find(t => t.slug === jogo.mandante);
        const visitante = tabelaProcessada.find(t => t.slug === jogo.visitante);

        if (mandante && visitante) {
          mandante.pj += 1;
          visitante.pj += 1;
          mandante.gm += gM;
          mandante.gc += gV;
          visitante.gm += gV;
          visitante.gc += gM;

          if (gM > gV) {
            mandante.pts += 3; mandante.vit += 1; visitante.der += 1;
          } else if (gM < gV) {
            visitante.pts += 3; visitante.vit += 1; mandante.der += 1;
          } else {
            mandante.pts += 1; visitante.pts += 1; mandante.e += 1; visitante.e += 1;
          }

          mandante.sg = mandante.gm - mandante.gc;
          visitante.sg = visitante.gm - visitante.gc;
        }
      }
    });
  });

  // Critérios de desempate: pontos, vitórias, saldo, gols pró
  tabelaProcessada.sort((a, b) => {
    if (b.pts !== a.pts) return b.pts - a.pts;
    if (b.vit !== a.vit) return b.vit - a.vit;
    if (b.sg !== a.sg) return b.sg - a.sg;
    return b.gm - a.gm;
  });

  // Atualiza posição e zona de cada clube
  tabelaProcessada.forEach((item, idx) => {
    item.pos = idx + 1;
    item.status = statusPorPosicao(item.pos);
  });

  LocalStorage.set("tabela_classificacao", tabelaProcessada);
  renderizarTabelaClassificacao(tabelaProcessada);
}

// ===== EVENTOS E TROCA DE RODADAS =====
function aoMudarRodadaNoCalendario(numeroRodada) {
  atualizarRodadaTabela(numeroRodada);
  if (typeof renderizarJogosDoCalendario === 'function') {
    renderizarJogosDoCalendario(numeroRodada);
  }
}

/* ======================= HAMBURGER MENU ======================= */
function toggleMobileMenu() {
  const mobileMenu = document.getElementById('mobileMenu');
  const hamburgerIcon = document.getElementById('hamburgerIcon');

  if (mobileMenu) {
    const isHidden = mobileMenu.classList.toggle('hidden');
    mobileMenu.classList.toggle('flex', !isHidden);

    if (hamburgerIcon) {
      hamburgerIcon.innerHTML = !isHidden
        ? '<path stroke-linecap="round" stroke-linejoin="round" d="M6 18L18 6M6 6l12 12"></path>'
        : '<path stroke-linecap="round" stroke-linejoin="round" d="M4 6h16M4 12h16M4 18h16"></path>';
    }
  }
}

function initHamburgerMenu() {
  const hamburgerBtn = document.getElementById('hamburgerBtn');
  if (hamburgerBtn) {
    // Clona o botão para remover listeners antigos
    const newBtn = hamburgerBtn.cloneNode(true);
    hamburgerBtn.parentNode.replaceChild(newBtn, hamburgerBtn);
    newBtn.addEventListener('click', (e) => {
      e.preventDefault();
      toggleMobileMenu();
    });
  }
}

// Listener dinâmico para os campos de placar
document.addEventListener('input', (event) => {
  if (event.target.classList.contains('input-placar')) {
    const jogoId = event.target.dataset.jogoId;
    const inputMandante = document.querySelector(`[data-mandante-id="${jogoId}"]`);
    const inputVisitante = document.querySelector(`[data-visitante-id="${jogoId}"]`);
    if (!inputMandante || !inputVisitante) return;

    const jogosSalvos = carregarJogosSalvos();
    jogosSalvos.forEach(rodadaObj => {
      const jogo = rodadaObj.jogos.find(j => j.id === jogoId);
      if (jogo) {
        jogo.golsMandante = inputMandante.value;
        jogo.golsVisitante = inputVisitante.value;
      }
    });

    LocalStorage.set("jogos_calendario", jogosSalvos);
    recalcularClassificacaoComPlacares(jogosSalvos);
    showToast("Placar e classificação atualizados!", "success");
  }
});

// ===== INICIALIZAÇÃO ÚNICA =====
document.addEventListener('DOMContentLoaded', () => {
  initTailwindConfig();
  initToastContainer();
  initHamburgerMenu();

  // Restaura simulação salva (mesclada com o calendário atual)
  recalcularClassificacaoComPlacares(carregarJogosSalvos());

  renderizarFiltros();
  renderizarLegendaClassificacao();
});