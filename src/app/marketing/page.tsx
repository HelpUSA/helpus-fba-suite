'use client';

import React, { useState, useMemo, useEffect } from 'react';
import {
  Megaphone,
  Tag,
  Image as ImageIcon,
  Sliders,
  Copy,
  Check,
  ExternalLink,
  ShieldCheck,
  AlertTriangle,
  DollarSign,
  TrendingUp,
  PackageCheck,
  Sparkles,
  CheckCircle2,
  Download,
  Target,
  Ban,
  Camera,
  Share2,
  MessageCircle,
  Send,
} from 'lucide-react';

interface KeywordItem {
  term: string;
  matchType: 'EXACT' | 'PHRASE';
  suggestedBid: number;
  intent: string;
}

const HIGH_INTENT_KEYWORDS: KeywordItem[] = [
  { term: 'reusable silicone cable ties', matchType: 'EXACT', suggestedBid: 0.34, intent: 'Altíssima conversão (busca exata do produto)' },
  { term: 'silicone cord organizer straps', matchType: 'EXACT', suggestedBid: 0.32, intent: 'Comprador buscando organização de cabos' },
  { term: 'rubber twist ties for cords', matchType: 'EXACT', suggestedBid: 0.32, intent: 'Substituto direto de velcro/plástico' },
  { term: 'cable management straps 20 pack', matchType: 'EXACT', suggestedBid: 0.32, intent: 'Busca específica pelo kit de 20 unidades' },
  { term: 'silicone wire ties reusable', matchType: 'EXACT', suggestedBid: 0.30, intent: 'Alta intenção técnica e doméstica' },
  { term: 'charger cord organizer ties', matchType: 'PHRASE', suggestedBid: 0.30, intent: 'Organizador de cabos de celular/USB' },
  { term: 'silicone cable straps', matchType: 'PHRASE', suggestedBid: 0.28, intent: 'Descoberta qualificada de médio alcance' },
  { term: 'cord wraps for appliances', matchType: 'PHRASE', suggestedBid: 0.28, intent: 'Uso em eletrodomésticos e escritório' },
];

const NEGATIVE_KEYWORDS = [
  'plastic zip ties',
  'nylon cable ties 1000 pack',
  'stainless steel zip ties',
  'metal cable ties',
  'velcro roll bulk',
  'adhesive cord clips',
  'wall mount cable raceway',
  'heavy duty industrial',
];

const CATALOG_PHOTOS = [
  { file: '1.jpg', title: 'Slot 1 — Imagem Principal (Fundo Branco Puro)', role: 'MAIN IMAGE (Obrigatória no topo)', recommended: true },
  { file: '2.jpg', title: 'Slot 2 — Infográfico de Benefícios & Flexibilidade', role: 'Carrossel Principal #2', recommended: true },
  { file: '3.jpg', title: 'Slot 3 — Close-up de Textura e Trava Dupla', role: 'Carrossel Principal #3', recommended: true },
  { file: '4.jpg', title: 'Slot 4 — Dimensões Exatas e Elasticidade', role: 'Carrossel Principal #4', recommended: true },
  { file: '5.jpg', title: 'Slot 5 — Aplicação em Cabos USB e Escritório', role: 'Carrossel Principal #5', recommended: true },
  { file: '6.jpg', title: 'Slot 6 — Resistência Térmica e Lavabilidade', role: 'Carrossel Principal #6', recommended: true },
  { file: '7.jpg', title: 'Slot 7 — Kit Completo 20 Unidades Multi-Uso', role: 'Carrossel Principal #7', recommended: true },
  { file: '8.jpg', title: 'Foto 8 — Organização de Cabos de Cozinha/Eletros', role: 'Ativo Extra / Teste A/B', recommended: false },
  { file: '9.jpg', title: 'Foto 9 — Comparativo Silicone vs Velcro Comum', role: 'Ativo Extra / Teste A/B', recommended: false },
  { file: '10.jpg', title: 'Foto 10 — Uso em Viagem e Mochila Tech', role: 'Ativo Extra / Teste A/B', recommended: false },
  { file: '11.jpg', title: 'Foto 11 — Visão Geral da Cartela de Cores', role: 'Ativo Extra / Catálogo', recommended: false },
  { file: '11-1.jpg', title: 'Foto 11-1 — Detalhe Variação Ângulo A', role: 'Ativo Complementar', recommended: false },
  { file: '11-2.jpg', title: 'Foto 11-2 — Detalhe Variação Ângulo B', role: 'Ativo Complementar', recommended: false },
  { file: '11-3.jpg', title: 'Foto 11-3 — Detalhe Variação Ângulo C', role: 'Ativo Complementar', recommended: false },
  { file: '11-4.jpg', title: 'Foto 11-4 — Detalhe Variação Ângulo D', role: 'Ativo Complementar', recommended: false },
  { file: '12.jpg', title: 'Foto 12 — Cenário Lifestyle Home Office', role: 'Ativo Lifestyle', recommended: false },
  { file: '13.jpg', title: 'Foto 13 — Selo Compacto de Especificação', role: 'Miniatura / Detalhe', recommended: false },
  { file: '14.jpg', title: 'Foto 14 — Demonstração de Fechamento Seguro', role: 'Ativo Explicativo', recommended: false },
  { file: '15.jpg', title: 'Foto 15 — Uso Doméstico e Fechamento de Sacos', role: 'Ativo Multiuso', recommended: false },
  { file: '16.jpg', title: 'Foto 16 — Composição Final Kit 20-Pack', role: 'Ativo de Fechamento', recommended: false },
];

const INSTAGRAM_POSTS = [
  {
    id: 'ig-magtreon',
    status: 'PRONTO P/ POSTAR (#4)',
    title: 'Magnésio L-Treonato 500mg — Nativos do Brasil',
    asin: 'B0HR81QWFS',
    marketplace: 'Amazon Brasil',
    image: '/images/marketing/instagram/magnesio_treonato_post.png',
    link: 'https://www.amazon.com.br/dp/B0HR81QWFS',
    caption: `🧠✨ MAGNÉSIO L-TREONATO 500mg — NATIVOS DO BRASIL

Foco, memória e clareza mental para o seu dia a dia! Conheça o Magnésio L-Treonato Nativos do Brasil, em embalagem com 60 cápsulas.

💚 Nativos do Brasil
💊 60 cápsulas (500mg)
🛒 Disponível na Amazon Brasil
💰 R$ 59,90 (5% OFF no Pix ou levando 2+ unidades!)

👉 QUER COMPRAR?

Comente "EU QUERO" aqui embaixo que eu te envio o link direto no seu Direct!

📦 Entrega rápida e segura diretamente pela Amazon.

#NativosDoBrasil #MagnesioTreonato #FocoEMemoria #AmazonBrasil #SuplementosAlimentares`,
  },
  {
    id: 'ig-nac',
    status: 'PRONTO P/ POSTAR (#5)',
    title: 'NAC N-Acetilcisteína 470mg — Nativos do Brasil',
    asin: 'B0HR7FQSKX',
    marketplace: 'Amazon Brasil',
    image: '/images/marketing/instagram/nac_post.png',
    link: 'https://www.amazon.com.br/dp/B0HR7FQSKX',
    caption: `🛡️🌿 NAC N-ACETILCISTEÍNA 470mg — NATIVOS DO BRASIL

Proteção celular, imunidade e suporte respiratório! Conheça o NAC N-Acetilcisteína Nativos do Brasil com 60 cápsulas.

💚 Nativos do Brasil
💊 60 cápsulas (470mg)
🛒 Disponível na Amazon Brasil
💰 R$ 59,90 (5% OFF no Pix ou levando 2+ unidades!)

👉 QUER COMPRAR?

Comente "EU QUERO" aqui embaixo que eu te envio o link direto no seu Direct!

#NativosDoBrasil #NAC #Imunidade #AmazonBrasil #SuplementosAlimentares`,
  },
  {
    id: 'ig-coq10',
    status: 'PRONTO P/ POSTAR (#6)',
    title: 'Coenzima Q10 + Vitamina E — Nativos do Brasil',
    asin: 'B0HR7GXK7N',
    marketplace: 'Amazon Brasil',
    image: '/images/marketing/instagram/coq10_post.png',
    link: 'https://www.amazon.com.br/dp/B0HR7GXK7N',
    caption: `⚡❤️ COENZIMA Q10 + VITAMINA E — NATIVOS DO BRASIL

Mais energia celular e saúde cardiovascular no seu dia a dia! Embalagem com 60 cápsulas.

💚 Nativos do Brasil
💊 60 cápsulas
🛒 Disponível na Amazon Brasil
💰 R$ 64,90 (5% OFF no Pix ou levando 2+ unidades!)

👉 QUER COMPRAR?

Comente "EU QUERO" aqui embaixo que eu te envio o link direto no seu Direct!

#NativosDoBrasil #CoenzimaQ10 #EnergiaCelular #AmazonBrasil #SuplementosAlimentares`,
  },
  {
    id: 'ig-6mag',
    status: 'PRONTO P/ POSTAR (#7)',
    title: 'Complexo 6 Magnésios 500mg — Nativos do Brasil',
    asin: 'B0HR76MXX8',
    marketplace: 'Amazon Brasil',
    image: '/images/marketing/instagram/6magnesios_post.png',
    link: 'https://www.amazon.com.br/dp/B0HR76MXX8',
    caption: `💪✨ COMPLEXO 6 MAGNÉSIOS 500mg — NATIVOS DO BRASIL

Combinação sinérgica de 6 fontes de magnésio para energia, sono e saúde muscular!

💚 Nativos do Brasil
💊 60 cápsulas
🛒 Disponível na Amazon Brasil
💰 R$ 54,90 (5% OFF no Pix ou levando 2+ unidades!)

👉 QUER COMPRAR?

Comente "EU QUERO" aqui embaixo que eu te envio o link direto no seu Direct!

#NativosDoBrasil #6Magnesios #SaudeMuscular #AmazonBrasil #SuplementosAlimentares`,
  },
  {
    id: 'ig-colag',
    status: 'PRONTO P/ POSTAR (#8)',
    title: 'Colágeno Hidrolisado + Vitamina C — Nativos do Brasil',
    asin: 'B0HR7LJJZB',
    marketplace: 'Amazon Brasil',
    image: '/images/marketing/instagram/colageno_post.png',
    link: 'https://www.amazon.com.br/dp/B0HR7LJJZB',
    caption: `✨💆 COLÁGENO HIDROLISADO + VITAMINA C — NATIVOS DO BRASIL

Firmeza para a pele, força para cabelos, unhas e articulações!

💚 Nativos do Brasil
💊 60 cápsulas
🛒 Disponível na Amazon Brasil
💰 R$ 49,90 (5% OFF no Pix ou levando 2+ unidades!)

👉 QUER COMPRAR?

Comente "EU QUERO" aqui embaixo que eu te envio o link direto no seu Direct!

#NativosDoBrasil #ColagenoHidrolisado #BelezaESaude #AmazonBrasil #SuplementosAlimentares`,
  },
  {
    id: 'ig-cable',
    status: 'PRONTO P/ POSTAR (EUA)',
    title: 'Reusable Silicone Cable Ties 20-Pack (Amazon US)',
    asin: 'B0HLTXWCV7',
    marketplace: 'Amazon US',
    image: '/images/marketing/instagram/cable_ties_post.jpg',
    link: 'https://www.amazon.com/dp/B0HLTXWCV7',
    caption: `🔌✨ ORGANIZE SEUS CABOS SEM BAGUNÇA! (AMAZON US)

Chega de fios enrolados na mesa, na cozinha ou na mochila! Conheça o kit HelpUS Reusable Silicone Cable Ties com 20 unidades reutilizáveis.

🇺🇸 Disponível na Amazon EUA (Prime)
🏷️ Cupom de US$ 1.00 OFF ativo na página!
💰 US$ 12.99 (ou US$ 11.99 com cupom)

👉 Comente "EU QUERO" que eu te envio o link direto da Amazon US!

#HelpUS #CableManagement #AmazonFinds #TechOrganization #SiliconeCableTies`,
  },
  {
    id: 'ig-explorers',
    status: 'PRONTO P/ POSTAR (LIVROS)',
    title: 'Pequenos Exploradores / Little Explorers (96 Páginas)',
    asin: 'B0HRSLQX4S',
    marketplace: 'Amazon KDP',
    image: '/images/marketing/instagram/pequenos_exploradores_post.jpg',
    link: 'https://www.amazon.com/author/wagnermedeiros',
    caption: `🎨🦁 PEQUENOS EXPLORADORES: MEU GRANDE LIVRO DE COLORIR E ATIVIDADES!

96 páginas com animais, alfabeto A-Z, números e jogos de lógica para crianças de 3 a 6 anos!

📚 Disponível na Amazon em Português, Inglês e Espanhol
✍️ Autor: Wagner Medeiros dos Santos / HelpUS Books Studio

👉 Comente "EU QUERO" que eu te envio o link direto ou acesse: amazon.com/author/wagnermedeiros

#PequenosExploradores #LivrosInfantis #EducacaoInfantil #AmazonKDP #WagnerMedeirosDosSantos`,
  },
];

const WHATSAPP_CAMPAIGNS = [
  {
    id: 'wa-books-free',
    label: '📚 Livros na Amazon (Página Oficial do Autor)',
    text: `📚✨ CONHEÇA TODOS OS MEUS LIVROS NA AMAZON (COM LIVRO GRÁTIS POR 48H!)

Já está disponível na minha Página Oficial de Autor na Amazon toda a coleção de livros publicados em Português, Inglês e Espanhol — incluindo a série de romance e mistério *As Crônicas de Liltwater* (Livros 1 e 2)!

🎁 DESTAQUE DE PROMOÇÃO GRATUITA (30/11 a 01/12):
A edição em Espanhol do Livro 2 (*El Registro de las Mareas Olvidadas*) estará 100% GRATUITA no Kindle por 48 horas!

👉 Acesse agora a minha Página de Autor e confira todos os títulos:
https://www.amazon.com/author/wagnermedeiros

✍️ Wagner Medeiros dos Santos`,
  },
  {
    id: 'wa-supplements-br',
    label: '🇧🇷 Suplementos Nativos do Brasil (5% Pix + Compre 2+)',
    text: `🌿💚 SUPLEMENTOS NATIVOS DO BRASIL NA AMAZON!

Conheça a nossa linha completa de suplementos (Magnésio L-Treonato, NAC, Coenzima Q10, Complexo 6 Magnésios, Colágeno + Vitamina C e Resveratrol):
✅ 5% de desconto automático À Vista no Pix!
✅ Compre 2 ou mais e ganhe 5% de desconto!

👉 Confira diretamente na Amazon Brasil!`,
  },
  {
    id: 'wa-cable-ties-us',
    label: '🇺🇸 Cabos de Silicone EUA (Cupom $1.00 OFF)',
    text: `🔌✨ Organize seus cabos sem bagunça! HelpUS Reusable Silicone Cable Ties (Kit 20 unidades) disponível na Amazon US com Cupom de US$ 1.00 OFF ativo: https://www.amazon.com/dp/B0HLTXWCV7`,
  },
];

export default function MarketingPage() {
  const [activeTab, setActiveTab] = useState<'ppc' | 'coupon' | 'photos' | 'simulator' | 'instagram' | 'whatsapp'>('ppc');
  const [waStatus, setWaStatus] = useState<{ configured: boolean; phoneNumberIdPreview?: string | null } | null>(null);
  const [waRecipients, setWaRecipients] = useState<string>('');
  const [waMode, setWaMode] = useState<'template_hello_world' | 'text'>('template_hello_world');
  const [waMessage, setWaMessage] = useState<string>(WHATSAPP_CAMPAIGNS[0].text);
  const [waSending, setWaSending] = useState<boolean>(false);
  const [waLogs, setWaLogs] = useState<Array<{ to: string; ok: boolean; messageId?: string; error?: string }>>([]);
  const [waError, setWaError] = useState<string | null>(null);

  useEffect(() => {
    fetch('/api/whatsapp/send')
      .then((r) => r.json())
      .then((data) => setWaStatus(data))
      .catch(() => setWaStatus({ configured: false }));
  }, []);

  const handleSendWhatsApp = async () => {
    setWaSending(true);
    setWaError(null);
    setWaLogs([]);
    const numbers = waRecipients
      .split(/[\n,;]+/)
      .map((s) => s.trim())
      .filter(Boolean);
    try {
      const res = await fetch('/api/whatsapp/send', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ to: numbers, mode: waMode, message: waMessage }),
      });
      const data = await res.json();
      if (!res.ok && data?.detail) {
        setWaError(data.detail);
      }
      if (Array.isArray(data?.results)) {
        setWaLogs(data.results);
      }
    } catch (err) {
      setWaError(err instanceof Error ? err.message : 'Erro ao conectar com /api/whatsapp/send');
    } finally {
      setWaSending(false);
    }
  };
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [checklist, setChecklist] = useState<Record<string, boolean>>({
    step1: false,
    step2: false,
    step3: false,
    step4: false,
    step5: false,
  });

  // Interactive Simulator States (defaulting to the audited 50-unit pilot)
  const [simPpcUnits, setSimPpcUnits] = useState<number>(15);
  const [simCouponUnits, setSimCouponUnits] = useState<number>(20);
  const [simCpc, setSimCpc] = useState<number>(0.32);
  const [simCr, setSimCr] = useState<number>(10);
  const [simCouponDiscount, setSimCouponDiscount] = useState<number>(1.0);
  const [includeExtraPackaging, setIncludeExtraPackaging] = useState<boolean>(false);

  const handleCopy = (text: string, id: string) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  const toggleCheck = (key: string) => {
    setChecklist((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  // Audited deterministic calculation for the 50-unit lot already at Amazon via Prep Ninjas
  const simResult = useMemo(() => {
    const totalUnits = 50;
    const clampedPpc = Math.min(totalUnits, Math.max(0, simPpcUnits));
    const clampedCoupon = Math.min(totalUnits - clampedPpc, Math.max(0, simCouponUnits));
    const organicFullUnits = totalUnits - clampedPpc - clampedCoupon;

    const fullPrice = 12.99;
    const promoPrice = Math.max(1, fullPrice - simCouponDiscount);

    const grossRevenue = (clampedPpc + organicFullUnits) * fullPrice + clampedCoupon * promoPrice;

    // Amazon Fees
    const fbaFeeTotal = totalUnits * 4.11; // $205.50
    const referralFullUnit = Number((fullPrice * 0.15).toFixed(2)); // $1.95
    const referralPromoUnit = Number((promoPrice * 0.15).toFixed(2)); // $1.80
    const referralTotal = (clampedPpc + organicFullUnits) * referralFullUnit + clampedCoupon * referralPromoUnit;

    // Marketing Costs inside Seller Central
    const clicks = simCr > 0 ? Math.round(clampedPpc / (simCr / 100)) : 0;
    const ppcSpend = clicks * simCpc;
    const couponFixedFee = clampedCoupon > 0 ? 5.0 : 0;
    const couponVariableFee = clampedCoupon > 0 ? clampedCoupon * (promoPrice * 0.025) : 0;
    const couponFeesTotal = Number((couponFixedFee + couponVariableFee).toFixed(2));

    // Net Payout deposited by Amazon into HelpUS LLC Bank Account
    const amazonNetPayout = grossRevenue - fbaFeeTotal - referralTotal - ppcSpend - couponFeesTotal;

    // Already paid costs (Sunk/Historical cash deployed for this 50-unit batch)
    const cogsTotal = totalUnits * 1.25; // $62.50
    const prepNinjasTotal = totalUnits * 1.50; // $75.00
    const inboundTotal = totalUnits * 0.80; // $40.00
    const extraPackagingTotal = includeExtraPackaging ? totalUnits * 0.25 : 0; // $12.50 optional hold
    const alreadyPaidTotal = cogsTotal + prepNinjasTotal + inboundTotal + extraPackagingTotal;

    const projectedOperatingProfit = amazonNetPayout - alreadyPaidTotal;

    return {
      totalUnits,
      clampedPpc,
      clampedCoupon,
      organicFullUnits,
      fullPrice,
      promoPrice,
      grossRevenue,
      fbaFeeTotal,
      referralTotal,
      clicks,
      ppcSpend,
      couponFeesTotal,
      amazonNetPayout,
      alreadyPaidTotal,
      projectedOperatingProfit,
    };
  }, [simPpcUnits, simCouponUnits, simCpc, simCr, simCouponDiscount, includeExtraPackaging]);

  return (
    <div className="p-4 lg:p-8 max-w-7xl mx-auto space-y-6 text-slate-100">
      {/* Top Banner: Product & Real Inventory Status */}
      <div className="bg-gradient-to-br from-slate-900 via-slate-900 to-emerald-950/40 border border-emerald-500/30 rounded-2xl p-6 shadow-xl">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
          <div className="space-y-2">
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-mono font-bold bg-emerald-500/15 text-emerald-400 border border-emerald-500/30">
                <PackageCheck className="w-3.5 h-3.5" />
                50 UNIDADES NO GALPÃO FBA AMAZON (ETIQUETADAS PELA PREP NINJAS)
              </span>
              <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-mono font-semibold bg-amber-500/15 text-amber-300 border border-amber-500/30">
                ASIN: B0HLTXWCV7
              </span>
              <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-mono font-semibold bg-slate-800 text-slate-300 border border-slate-700">
                SKU: HU-SIL-CABLE-FBA-2026
              </span>
            </div>
            <h1 className="text-2xl lg:text-3xl font-bold tracking-tight text-white flex items-center gap-2.5">
              <Megaphone className="w-7 h-7 text-emerald-400 shrink-0" />
              Central de Configuracão de Marketing & PPC — Lote Piloto (50 Un.)
            </h1>
            <p className="text-sm text-slate-300 max-w-3xl">
              Painel de simulação e parametrização (<code>SIMULATION_ONLY</code>) para o <strong>Amazon Seller Central</strong> do produto{' '}
              <span className="text-emerald-400 font-semibold">
                Reusable Silicone Cable Ties 20-Pack Cord Management Straps
              </span>
              . Lote atual fixado exclusivamente no <strong>Cenário A (Prep Ninjas, 50 unidades)</strong>; o Cenário B aplica-se somente a cotações de reposições futuras. A cobrança de anúncios PPC e cupons depende do perfil e método de faturamento configurado no Seller Central (dedução em saldo ou cartão cadastrado).
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-2.5 shrink-0">
            <a
              href="https://sellercentral.amazon.com/advertising/campaign-manager"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl text-xs font-bold bg-emerald-500 hover:bg-emerald-400 text-slate-950 transition shadow-lg shadow-emerald-500/20"
            >
              <span>Abrir Campaign Manager</span>
              <ExternalLink className="w-4 h-4" />
            </a>
            <a
              href="https://sellercentral.amazon.com/coupons"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl text-xs font-bold bg-slate-800 hover:bg-slate-700 text-white border border-slate-700 transition"
            >
              <span>Abrir Painel de Cupons</span>
              <ExternalLink className="w-4 h-4" />
            </a>
          </div>
        </div>

        {/* 4 Summary Financial Cards for the 50-Unit Batch */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mt-6 pt-6 border-t border-slate-800/80">
          <div className="bg-slate-950/60 border border-slate-800 rounded-xl p-4">
            <div className="flex items-center justify-between text-xs text-slate-400 font-mono">
              <span>VENDAS BRUTAS (50 UN.)</span>
              <DollarSign className="w-4 h-4 text-slate-400" />
            </div>
            <div className="text-2xl font-bold text-white mt-1">USD 629.50</div>
            <div className="text-[11px] text-slate-400 mt-1">
              30 un. × $12.99 + 20 un. c/ cupom × $11.99
            </div>
          </div>

          <div className="bg-slate-950/60 border border-slate-800 rounded-xl p-4">
            <div className="flex items-center justify-between text-xs text-amber-400 font-mono">
              <span>ORÇAMENTO MARKETING (INTERNO)</span>
              <Target className="w-4 h-4 text-amber-400" />
            </div>
            <div className="text-2xl font-bold text-amber-300 mt-1">USD 59.00</div>
            <div className="text-[11px] text-slate-400 mt-1">
              PPC: $48.00 (Teto $50) + Taxas Cupom: $11.00
            </div>
          </div>

          <div className="bg-emerald-950/30 border border-emerald-500/40 rounded-xl p-4">
            <div className="flex items-center justify-between text-xs text-emerald-400 font-mono font-bold">
              <span>REPASSE AMAZON ESTIMADO / NÃO RECEBIDO</span>
              <TrendingUp className="w-4 h-4 text-emerald-400" />
            </div>
            <div className="text-2xl font-bold text-emerald-300 mt-1">+USD 270.50</div>
            <div className="text-[11px] text-emerald-200/80 mt-1">
              SIMULATION_ONLY • Antes de liquidação e faturamento real
            </div>
          </div>

          <div className="bg-slate-950/60 border border-emerald-500/30 rounded-xl p-4">
            <div className="flex items-center justify-between text-xs text-emerald-400 font-mono">
              <span>LUCRO OPERACIONAL PROJETADO</span>
              <Sparkles className="w-4 h-4 text-emerald-400" />
            </div>
            <div className="text-2xl font-bold text-white mt-1">+USD 93.00</div>
            <div className="text-[11px] text-slate-400 mt-1">
              Após repor os $177.50 já pagos (Produto + Prep Ninjas + Frete)
            </div>
          </div>
        </div>
      </div>

      {/* Navigation Tabs */}
      <div className="flex flex-wrap gap-2 border-b border-slate-800 pb-3">
        <button
          onClick={() => setActiveTab('ppc')}
          className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-bold transition ${
            activeTab === 'ppc'
              ? 'bg-emerald-500 text-slate-950 shadow-md shadow-emerald-500/20'
              : 'bg-slate-900 text-slate-300 hover:bg-slate-800 border border-slate-800'
          }`}
        >
          <Target className="w-4 h-4" />
          <span>1. Configurar Anúncios PPC ($48 / Teto $50)</span>
        </button>

        <button
          onClick={() => setActiveTab('coupon')}
          className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-bold transition ${
            activeTab === 'coupon'
              ? 'bg-emerald-500 text-slate-950 shadow-md shadow-emerald-500/20'
              : 'bg-slate-900 text-slate-300 hover:bg-slate-800 border border-slate-800'
          }`}
        >
          <Tag className="w-4 h-4" />
          <span>2. Configurar Cupom $1.00 OFF (20 Resgates)</span>
        </button>

        <button
          onClick={() => setActiveTab('photos')}
          className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-bold transition ${
            activeTab === 'photos'
              ? 'bg-emerald-500 text-slate-950 shadow-md shadow-emerald-500/20'
              : 'bg-slate-900 text-slate-300 hover:bg-slate-800 border border-slate-800'
          }`}
        >
          <ImageIcon className="w-4 h-4" />
          <span>3. Galeria das 20 Fotos Prontas (Catálogo)</span>
        </button>

        <button
          onClick={() => setActiveTab('simulator')}
          className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-bold transition ${
            activeTab === 'simulator'
              ? 'bg-emerald-500 text-slate-950 shadow-md shadow-emerald-500/20'
              : 'bg-slate-900 text-slate-300 hover:bg-slate-800 border border-slate-800'
          }`}
        >
          <Sliders className="w-4 h-4" />
          <span>4. Simulador Interativo & Auditoria (50 Un.)</span>
        </button>

        <button
          onClick={() => setActiveTab('instagram')}
          className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-bold transition ${
            activeTab === 'instagram'
              ? 'bg-pink-500 text-white shadow-md shadow-pink-500/20'
              : 'bg-slate-900 text-pink-300 hover:bg-slate-800 border border-pink-500/30'
          }`}
        >
          <Camera className="w-4 h-4" />
          <span>5. Instagram (@wagnerm3d — Posts Prontos)</span>
        </button>

        <button
          onClick={() => setActiveTab('whatsapp')}
          className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-bold transition ${
            activeTab === 'whatsapp'
              ? 'bg-green-500 text-slate-950 shadow-md shadow-green-500/20'
              : 'bg-slate-900 text-green-300 hover:bg-slate-800 border border-green-500/30'
          }`}
        >
          <MessageCircle className="w-4 h-4" />
          <span>6. WhatsApp Oficial (Disparos)</span>
        </button>
      </div>

      {/* TAB 1: PPC CONFIGURATION */}
      {activeTab === 'ppc' && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Campaign 1: Automatic Discovery */}
            <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 space-y-4">
              <div className="flex items-center justify-between">
                <span className="px-2.5 py-1 rounded-full text-[11px] font-mono font-bold bg-blue-500/15 text-blue-400 border border-blue-500/30">
                  CAMPANHA 1 DE 2 — AUTOMÁTICA
                </span>
                <span className="text-xs font-mono text-slate-400">Orçamento: USD 2.50 / dia</span>
              </div>
              <h2 className="text-lg font-bold text-white">
                Sponsored Products — Auto Discovery (Descoberta)
              </h2>
              <p className="text-xs text-slate-300">
                Não exige marca registrada. O algoritmo da Amazon exibe seu produto automaticamente para buscas equivalentes e páginas de concorrentes mais caros.
              </p>

              <div className="bg-slate-950 border border-slate-800 rounded-xl p-3.5 space-y-2.5 text-xs">
                <div className="flex items-center justify-between">
                  <span className="text-slate-400">Nome da Campanha:</span>
                  <div className="flex items-center gap-2">
                    <code className="text-emerald-400 font-mono font-bold">
                      HU-SP-AUTO-B0HLTXWCV7-PILOT50
                    </code>
                    <button
                      onClick={() => handleCopy('HU-SP-AUTO-B0HLTXWCV7-PILOT50', 'camp1')}
                      className="p-1 rounded bg-slate-800 hover:bg-slate-700 text-slate-200"
                      title="Copiar nome"
                    >
                      {copiedId === 'camp1' ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                    </button>
                  </div>
                </div>
                <div className="flex items-center justify-between border-t border-slate-800/80 pt-2">
                  <span className="text-slate-400">Produto / ASIN:</span>
                  <span className="font-mono text-white font-semibold">B0HLTXWCV7 (SKU: HU-SIL-CABLE-FBA-2026)</span>
                </div>
                <div className="flex items-center justify-between border-t border-slate-800/80 pt-2">
                  <span className="text-slate-400">Targeting (Segmentação):</span>
                  <span className="font-semibold text-white">Automatic Targeting</span>
                </div>
                <div className="flex items-center justify-between border-t border-slate-800/80 pt-2">
                  <span className="text-slate-400">Bidding Strategy (Estratégia):</span>
                  <span className="font-semibold text-emerald-400">Dynamic bids - down only (Apenas reduzir)</span>
                </div>
                <div className="flex items-center justify-between border-t border-slate-800/80 pt-2">
                  <span className="text-slate-400">Lances por Grupo Automático:</span>
                  <span className="font-mono text-white">
                    Close: <b>$0.32</b> | Loose: <b>$0.24</b> | Subst: <b>$0.28</b> | Compl: <b>$0.20</b>
                  </span>
                </div>
                <div className="flex items-center justify-between border-t border-slate-800/80 pt-2">
                  <span className="text-slate-400">Orçamento Diário (Daily Budget):</span>
                  <span className="font-mono font-bold text-emerald-400">USD 2.50 / dia (10 dias = USD 25.00)</span>
                </div>
              </div>
            </div>

            {/* Campaign 2: Manual High-Intent Keywords */}
            <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 space-y-4">
              <div className="flex items-center justify-between">
                <span className="px-2.5 py-1 rounded-full text-[11px] font-mono font-bold bg-emerald-500/15 text-emerald-400 border border-emerald-500/30">
                  CAMPANHA 2 DE 2 — MANUAL ALTA INTENÇÃO
                </span>
                <span className="text-xs font-mono text-slate-400">Orçamento: USD 2.50 / dia</span>
              </div>
              <h2 className="text-lg font-bold text-white">
                Sponsored Products — Exact & Phrase High-Intent
              </h2>
              <p className="text-xs text-slate-300">
                Focada exclusivamente em termos de compradores prontos para fechar pedido de organizadores de cabos de silicone reutilizáveis.
              </p>

              <div className="bg-slate-950 border border-slate-800 rounded-xl p-3.5 space-y-2.5 text-xs">
                <div className="flex items-center justify-between">
                  <span className="text-slate-400">Nome da Campanha:</span>
                  <div className="flex items-center gap-2">
                    <code className="text-emerald-400 font-mono font-bold">
                      HU-SP-EXACT-B0HLTXWCV7-PILOT50
                    </code>
                    <button
                      onClick={() => handleCopy('HU-SP-EXACT-B0HLTXWCV7-PILOT50', 'camp2')}
                      className="p-1 rounded bg-slate-800 hover:bg-slate-700 text-slate-200"
                      title="Copiar nome"
                    >
                      {copiedId === 'camp2' ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                    </button>
                  </div>
                </div>
                <div className="flex items-center justify-between border-t border-slate-800/80 pt-2">
                  <span className="text-slate-400">Targeting (Segmentação):</span>
                  <span className="font-semibold text-white">Manual Targeting &rarr; Keyword Targeting</span>
                </div>
                <div className="flex items-center justify-between border-t border-slate-800/80 pt-2">
                  <span className="text-slate-400">Bidding Strategy (Estratégia):</span>
                  <span className="font-semibold text-emerald-400">Dynamic bids - down only (Apenas reduzir)</span>
                </div>
                <div className="flex items-center justify-between border-t border-slate-800/80 pt-2">
                  <span className="text-slate-400">Lance Máximo de Segurança (CPC):</span>
                  <span className="font-mono text-white font-bold">USD 0.28 a USD 0.34 (Abaixo do Break-even de $0.338)</span>
                </div>
                <div className="flex items-center justify-between border-t border-slate-800/80 pt-2">
                  <span className="text-slate-400">Orçamento Diário (Daily Budget):</span>
                  <span className="font-mono font-bold text-emerald-400">USD 2.50 / dia (Total 2 Campanhas = USD 5.00/dia)</span>
                </div>
              </div>
            </div>
          </div>

          {/* Keywords Table + Negative Keywords */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="lg:col-span-2 bg-slate-900 border border-slate-800 rounded-2xl p-6 space-y-4">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                <div>
                  <h3 className="text-base font-bold text-white">
                    Banco de Palavras-Chave de Alta Conversão (Campanha Manual)
                  </h3>
                  <p className="text-xs text-slate-400">
                    Copie e cole no campo &ldquo;Enter List&rdquo; de Keywords na criação da Campanha 2.
                  </p>
                </div>
                <button
                  onClick={() =>
                    handleCopy(
                      HIGH_INTENT_KEYWORDS.map((k) => k.term).join('\n'),
                      'all-kw'
                    )
                  }
                  className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-bold bg-emerald-500/15 hover:bg-emerald-500/25 text-emerald-400 border border-emerald-500/30 transition"
                >
                  {copiedId === 'all-kw' ? (
                    <>
                      <Check className="w-4 h-4" />
                      <span>8 Keywords Copiadas!</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-4 h-4" />
                      <span>Copiar Todas as Keywords</span>
                    </>
                  )}
                </button>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse text-xs">
                  <thead>
                    <tr className="border-b border-slate-800 text-slate-400 font-mono">
                      <th className="py-2.5 px-3">Keyword (Termo de Busca)</th>
                      <th className="py-2.5 px-3">Match Type</th>
                      <th className="py-2.5 px-3">Lance (Bid)</th>
                      <th className="py-2.5 px-3">Justificativa</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-800/60">
                    {HIGH_INTENT_KEYWORDS.map((kw) => (
                      <tr key={kw.term} className="hover:bg-slate-800/30">
                        <td className="py-2.5 px-3 font-mono font-semibold text-white">{kw.term}</td>
                        <td className="py-2.5 px-3">
                          <span
                            className={`px-2 py-0.5 rounded font-mono text-[10px] font-bold ${
                              kw.matchType === 'EXACT'
                                ? 'bg-emerald-500/15 text-emerald-400 border border-emerald-500/30'
                                : 'bg-blue-500/15 text-blue-400 border border-blue-500/30'
                            }`}
                          >
                            {kw.matchType}
                          </span>
                        </td>
                        <td className="py-2.5 px-3 font-mono font-bold text-emerald-400">
                          ${kw.suggestedBid.toFixed(2)}
                        </td>
                        <td className="py-2.5 px-3 text-slate-400">{kw.intent}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Negative Keywords Box */}
            <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="text-base font-bold text-white flex items-center gap-2">
                  <Ban className="w-4 h-4 text-rose-400" />
                  <span>Negative Keywords</span>
                </h3>
                <button
                  onClick={() => handleCopy(NEGATIVE_KEYWORDS.join('\n'), 'neg-kw')}
                  className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-[11px] font-bold bg-rose-500/15 hover:bg-rose-500/25 text-rose-300 border border-rose-500/30 transition"
                >
                  {copiedId === 'neg-kw' ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                  <span>{copiedId === 'neg-kw' ? 'Copiado!' : 'Copiar Lista'}</span>
                </button>
              </div>
              <p className="text-xs text-slate-400">
                Cole em <strong>Negative Keyword Targeting (Negative Phrase)</strong> nas duas campanhas para evitar cliques de quem procura lacre plástico descartável ou fita metálica:
              </p>
              <div className="space-y-1.5">
                {NEGATIVE_KEYWORDS.map((neg) => (
                  <div
                    key={neg}
                    className="flex items-center justify-between px-3 py-1.5 rounded-lg bg-slate-950 border border-slate-800 text-xs font-mono text-rose-300"
                  >
                    <span>{neg}</span>
                    <span className="text-[10px] text-slate-500">NEGATIVE PHRASE</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Interactive Execution Checklist */}
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 space-y-4">
            <h3 className="text-base font-bold text-white flex items-center gap-2">
              <CheckCircle2 className="w-5 h-5 text-emerald-400" />
              Checklist Rápido de Ativação no Amazon Seller Central
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-3">
              {[
                { id: 'step1', label: '1. Subir as 7 fotos recomendadas no ASIN B0HLTXWCV7' },
                { id: 'step2', label: '2. Criar o Cupom de $1.00 OFF (Aba 2 ao lado)' },
                { id: 'step3', label: '3. Criar Campanha 1 (Auto Discovery — $2.50/dia)' },
                { id: 'step4', label: '4. Criar Campanha 2 (Manual Exact — $2.50/dia)' },
                { id: 'step5', label: '5. Inserir Lista de Negative Keywords nas 2 campanhas' },
              ].map((step) => (
                <button
                  key={step.id}
                  onClick={() => toggleCheck(step.id)}
                  className={`p-3.5 rounded-xl border text-left text-xs transition flex items-start gap-2.5 ${
                    checklist[step.id]
                      ? 'bg-emerald-500/15 border-emerald-500/40 text-emerald-300 font-semibold'
                      : 'bg-slate-950 border-slate-800 text-slate-300 hover:border-slate-700'
                  }`}
                >
                  <input
                    type="checkbox"
                    checked={!!checklist[step.id]}
                    readOnly
                    className="mt-0.5 rounded border-slate-700 text-emerald-500 focus:ring-0"
                  />
                  <span>{step.label}</span>
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* TAB 2: COUPON CONFIGURATION */}
      {activeTab === 'coupon' && (
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 space-y-6">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 border-b border-slate-800 pb-4">
            <div>
              <span className="px-2.5 py-1 rounded-full text-[11px] font-mono font-bold bg-emerald-500/15 text-emerald-400 border border-emerald-500/30">
                SELO VERDE &ldquo;SAVE $1.00&rdquo; NA BUSCA DA AMAZON
              </span>
              <h2 className="text-xl font-bold text-white mt-2">
                Configuração Exata do Cupom Promocional (Regra Amazon US Pós-Jun/2025)
              </h2>
              <p className="text-xs text-slate-400 mt-1">
                Acesse no Seller Central: <strong>Advertising &rarr; Coupons &rarr; Create a new coupon</strong> e preencha exatamente com os dados abaixo:
              </p>
            </div>
            <div className="bg-emerald-500/10 border border-emerald-500/30 rounded-xl px-4 py-3 text-center shrink-0">
              <div className="text-[10px] font-mono uppercase text-emerald-400 font-bold">Prévia na Busca da Amazon</div>
              <div className="mt-1 inline-block bg-emerald-500 text-slate-950 font-extrabold text-xs px-2.5 py-1 rounded">
                Save $1.00
              </div>
              <div className="text-[11px] text-slate-300 mt-1">with coupon (Preço final: $11.99)</div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-slate-950 border border-slate-800 rounded-xl p-5 space-y-3.5 text-xs">
              <h3 className="text-sm font-bold text-white">Campos do Formulário no Seller Central</h3>

              <div className="flex items-center justify-between py-2 border-b border-slate-800">
                <span className="text-slate-400">1. Buscar Produto (ASIN / SKU):</span>
                <div className="flex items-center gap-2">
                  <code className="text-emerald-400 font-mono font-bold">B0HLTXWCV7</code>
                  <button
                    onClick={() => handleCopy('B0HLTXWCV7', 'cp-asin')}
                    className="p-1 rounded bg-slate-800 hover:bg-slate-700 text-slate-200"
                  >
                    {copiedId === 'cp-asin' ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                  </button>
                </div>
              </div>

              <div className="flex items-center justify-between py-2 border-b border-slate-800">
                <span className="text-slate-400">2. Tipo de Desconto (Discount Type):</span>
                <span className="font-bold text-white">Money Off (Desconto em Dólar)</span>
              </div>

              <div className="flex items-center justify-between py-2 border-b border-slate-800">
                <span className="text-slate-400">3. Valor do Desconto (Discount Amount):</span>
                <span className="font-mono font-bold text-emerald-400 text-sm">USD 1.00</span>
              </div>

              <div className="flex items-center justify-between py-2 border-b border-slate-800">
                <span className="text-slate-400">4. Limite por Cliente (Redemption Limit):</span>
                <span className="font-semibold text-white">Yes — Limit to one per customer</span>
              </div>

              <div className="flex items-center justify-between py-2 border-b border-slate-800">
                <span className="text-slate-400">5. Título do Cupom (Coupon Title):</span>
                <div className="flex items-center gap-2">
                  <code className="text-emerald-400 font-mono">
                    Save $1.00 on Reusable Silicone Cable Ties 20-Pack
                  </code>
                  <button
                    onClick={() =>
                      handleCopy('Save $1.00 on Reusable Silicone Cable Ties 20-Pack', 'cp-title')
                    }
                    className="p-1 rounded bg-slate-800 hover:bg-slate-700 text-slate-200"
                  >
                    {copiedId === 'cp-title' ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                  </button>
                </div>
              </div>

              <div className="flex items-center justify-between py-2">
                <span className="text-slate-400">6. Duração Recomendada:</span>
                <span className="font-semibold text-white">14 dias (Desativar ao completar 20 resgates)</span>
              </div>
            </div>

            <div className="bg-slate-950 border border-slate-800 rounded-xl p-5 space-y-4 text-xs">
              <h3 className="text-sm font-bold text-white">Auditoria de Custos do Cupom (20 Unidades)</h3>
              <p className="text-slate-400 leading-relaxed">
                Conforme a tabela vigente da Amazon US (atualizada em junho/2025), a plataforma cobra uma taxa fixa única de <strong>USD 5.00</strong> por campanha de cupom + <strong>2.5%</strong> sobre o valor das vendas com cupom:
              </p>

              <div className="space-y-2 bg-slate-900 p-4 rounded-xl border border-slate-800 font-mono">
                <div className="flex justify-between">
                  <span className="text-slate-400">Preço Cheio de Catálogo:</span>
                  <span className="text-white">USD 12.99</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-400">Desconto Concedido ao Cliente:</span>
                  <span className="text-amber-400">-USD 1.00 (Cliente paga USD 11.99)</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-400">Taxa Fixa da Campanha (20 resgates):</span>
                  <span className="text-slate-300">USD 5.00 ($0.25 / un.)</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-400">Taxa Variável 2.5% (20 × $11.99):</span>
                  <span className="text-slate-300">USD 6.00 ($0.30 / un.)</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-400">Economia na Comissão 15% da Amazon:</span>
                  <span className="text-emerald-400">+USD 3.00 (+$0.15 / un.)</span>
                </div>
                <div className="flex justify-between pt-2 border-t border-slate-800 font-bold">
                  <span className="text-white">Total Taxas da Plataforma de Cupom:</span>
                  <span className="text-emerald-400">USD 11.00 no lote</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* TAB 3: 20 PHOTOS GALLERY */}
      {activeTab === 'photos' && (
        <div className="space-y-6">
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
              <div>
                <h2 className="text-lg font-bold text-white">
                  Galeria Oficial de Fotos de Marketing & Catálogo (20 Imagens Prontas)
                </h2>
                <p className="text-xs text-slate-400">
                  As 7 primeiras fotos marcadas em verde compõem o carrossel principal recomendado em{' '}
                  <strong>Inventory &rarr; Manage All Inventory &rarr; B0HLTXWCV7 &rarr; Edit &rarr; Images</strong>.
                </p>
              </div>
              <span className="px-3 py-1.5 rounded-xl text-xs font-mono font-bold bg-emerald-500/15 text-emerald-400 border border-emerald-500/30">
                Custo de Produção: USD 0.00 (Ativo Próprio)
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
              {CATALOG_PHOTOS.map((photo) => (
                <div
                  key={photo.file}
                  className={`rounded-xl overflow-hidden border flex flex-col justify-between transition ${
                    photo.recommended
                      ? 'bg-slate-950 border-emerald-500/40 shadow-md shadow-emerald-500/5'
                      : 'bg-slate-950/60 border-slate-800'
                  }`}
                >
                  <div>
                    <div className="relative aspect-square bg-white flex items-center justify-center overflow-hidden">
                      <img
                        src={`/images/marketing/cable-ties/${photo.file}`}
                        alt={photo.title}
                        className="w-full h-full object-contain p-2"
                        loading="lazy"
                      />
                      {photo.recommended && (
                        <span className="absolute top-2 left-2 px-2 py-0.5 rounded-md text-[10px] font-mono font-bold bg-emerald-500 text-slate-950 shadow">
                          RECOMENDADA
                        </span>
                      )}
                    </div>
                    <div className="p-3 space-y-1">
                      <div className="text-[11px] font-mono text-emerald-400 font-semibold">
                        {photo.role}
                      </div>
                      <div className="text-xs font-bold text-white leading-snug">{photo.title}</div>
                    </div>
                  </div>
                  <div className="p-3 pt-0">
                    <a
                      href={`/images/marketing/cable-ties/${photo.file}`}
                      download={`B0HLTXWCV7_${photo.file}`}
                      className="w-full inline-flex items-center justify-center gap-1.5 px-3 py-1.5 rounded-lg text-[11px] font-bold bg-slate-800 hover:bg-slate-700 text-slate-200 transition"
                    >
                      <Download className="w-3.5 h-3.5" />
                      <span>Baixar ({photo.file})</span>
                    </a>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* TAB 4: INTERACTIVE 50-UNIT SIMULATOR */}
      {activeTab === 'simulator' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-5 bg-slate-900 border border-slate-800 rounded-2xl p-6 space-y-5">
            <div>
              <h2 className="text-lg font-bold text-white">
                Parâmetros de Simulação (Lote Fixo: 50 Un.)
              </h2>
              <p className="text-xs text-slate-400">
                Ajuste os controles abaixo para simular variações de cliques, vendas com cupom e CPC nas 50 unidades já estocadas na Amazon.
              </p>
            </div>

            <div className="space-y-4 text-xs">
              <div>
                <div className="flex justify-between mb-1">
                  <span className="text-slate-300 font-semibold">Vendas via Anúncio PPC (Sem Cupom):</span>
                  <span className="font-mono font-bold text-emerald-400">{simResult.clampedPpc} un.</span>
                </div>
                <input
                  type="range"
                  min={0}
                  max={50}
                  value={simPpcUnits}
                  onChange={(e) => setSimPpcUnits(Number(e.target.value))}
                  className="w-full accent-emerald-500"
                />
              </div>

              <div>
                <div className="flex justify-between mb-1">
                  <span className="text-slate-300 font-semibold">Vendas com Cupom ($1.00 OFF):</span>
                  <span className="font-mono font-bold text-emerald-400">{simResult.clampedCoupon} un.</span>
                </div>
                <input
                  type="range"
                  min={0}
                  max={50 - simResult.clampedPpc}
                  value={simResult.clampedCoupon}
                  onChange={(e) => setSimCouponUnits(Number(e.target.value))}
                  className="w-full accent-emerald-500"
                />
                <div className="text-[11px] text-slate-400 mt-1">
                  Vendas Orgânicas a Preço Cheio ($12.99): <strong>{simResult.organicFullUnits} unidades</strong>
                </div>
              </div>

              <div>
                <div className="flex justify-between mb-1">
                  <span className="text-slate-300 font-semibold">Custo Médio por Clique (CPC):</span>
                  <span className="font-mono font-bold text-emerald-400">${simCpc.toFixed(2)}</span>
                </div>
                <input
                  type="range"
                  min={0.15}
                  max={0.60}
                  step={0.01}
                  value={simCpc}
                  onChange={(e) => setSimCpc(Number(e.target.value))}
                  className="w-full accent-emerald-500"
                />
              </div>

              <div>
                <div className="flex justify-between mb-1">
                  <span className="text-slate-300 font-semibold">Taxa de Conversão Esperada (CR %):</span>
                  <span className="font-mono font-bold text-emerald-400">{simCr}%</span>
                </div>
                <input
                  type="range"
                  min={5}
                  max={25}
                  step={1}
                  value={simCr}
                  onChange={(e) => setSimCr(Number(e.target.value))}
                  className="w-full accent-emerald-500"
                />
              </div>

              <div className="pt-2 border-t border-slate-800">
                <label className="flex items-center gap-2.5 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={includeExtraPackaging}
                    onChange={(e) => setIncludeExtraPackaging(e.target.checked)}
                    className="rounded border-slate-700 text-emerald-500"
                  />
                  <span className="text-slate-300">
                    Incluir provisão extra de embalagem ($0.25/un = $12.50) além da fatura Prep Ninjas ($1.50/un)
                  </span>
                </label>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7 bg-slate-900 border border-slate-800 rounded-2xl p-6 space-y-5">
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-bold text-white">
                Demonstrativo Simulado das 50 Unidades (Prep Ninjas Realizado)
              </h2>
              <span className="px-2.5 py-1 rounded-full text-[10px] font-mono font-bold bg-amber-500/15 text-amber-300 border border-amber-500/30">
                SIMULATION_ONLY
              </span>
            </div>

            <div className="bg-slate-950 border border-slate-800 rounded-xl p-4 space-y-2.5 font-mono text-xs">
              <div className="flex justify-between text-slate-300">
                <span>Faturamento Bruto ({simResult.clampedPpc + simResult.organicFullUnits}×$12.99 + {simResult.clampedCoupon}×$11.99):</span>
                <span className="font-bold text-white">+USD {simResult.grossRevenue.toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-slate-400">
                <span>(-) Taxas Logísticas Amazon FBA (50 un. × $4.11):</span>
                <span>-USD {simResult.fbaFeeTotal.toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-slate-400">
                <span>(-) Comissão Amazon Referral Fee (15%):</span>
                <span>-USD {simResult.referralTotal.toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-amber-300">
                <span>(-) Gasto com Anúncios PPC ({simResult.clicks} cliques × ${simCpc.toFixed(2)}):</span>
                <span>-USD {simResult.ppcSpend.toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-amber-300">
                <span>(-) Taxas Plataforma de Cupons ($5 fixo + 2.5% variável):</span>
                <span>-USD {simResult.couponFeesTotal.toFixed(2)}</span>
              </div>

              <div className="flex justify-between pt-3 border-t border-slate-800 text-sm font-bold text-emerald-400">
                <span>= REPASSE AMAZON ESTIMADO / NÃO RECEBIDO (SIMULATION_ONLY):</span>
                <span>+USD {simResult.amazonNetPayout.toFixed(2)}</span>
              </div>

              <div className="flex justify-between pt-2 text-slate-400">
                <span>(-) Custos Já Pagos (Produto $62.50 + Prep Ninjas $75 + Frete $40{includeExtraPackaging ? ' + Emb. $12.50' : ''}):</span>
                <span>-USD {simResult.alreadyPaidTotal.toFixed(2)}</span>
              </div>

              <div className="flex justify-between pt-3 border-t border-slate-800 text-base font-extrabold text-white">
                <span>= LUCRO OPERACIONAL PROJETADO (ANTES DE AJUSTES NÃO MODELADOS):</span>
                <span className={simResult.projectedOperatingProfit >= 0 ? 'text-emerald-400' : 'text-rose-400'}>
                  {simResult.projectedOperatingProfit >= 0 ? '+' : ''}USD {simResult.projectedOperatingProfit.toFixed(2)}
                </span>
              </div>
            </div>

            <div className="bg-slate-950/60 border border-slate-800 rounded-xl p-4 flex items-start gap-3 text-xs text-slate-400">
              <ShieldCheck className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
              <div>
                <strong className="text-slate-200">Nota de Governança e Transparência Técnica:</strong> Este painel opera em modo determinístico <code>SIMULATION_ONLY</code>. A aplicação web não executa cobranças automáticas nem altera o banco de dados contábil NeonDB. As ativações de campanhas e cupons ocorrem exclusivamente sob seu comando no portal Amazon Seller Central.
              </div>
            </div>
          </div>
        </div>
      )}

      {/* TAB 5: INSTAGRAM (@wagnerm3d) */}
      {activeTab === 'instagram' && (
        <div className="space-y-6">
          <div className="bg-gradient-to-r from-pink-950/40 via-slate-900 to-slate-900 border border-pink-500/30 rounded-2xl p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <span className="px-2.5 py-1 rounded-full text-[11px] font-mono font-bold bg-pink-500/20 text-pink-300 border border-pink-500/30">
                INTEGRAÇÃO SOCIAL • @wagnerm3d (20,7 mil seguidores)
              </span>
              <h2 className="text-xl font-bold text-white mt-2 flex items-center gap-2">
                <Camera className="w-5 h-5 text-pink-400" />
                Estúdio de Posts Prontos para o Instagram
              </h2>
              <p className="text-xs text-slate-300 mt-1">
                Todos os posts padronizados no estilo do seu perfil <strong>@wagnerm3d</strong>: baixe a arte, copie a legenda com 1 clique e publique direto no seu Instagram.
              </p>
            </div>
            <a
              href="https://www.instagram.com/wagnerm3d/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-bold bg-pink-500 hover:bg-pink-400 text-white transition shrink-0"
            >
              <span>Abrir @wagnerm3d</span>
              <ExternalLink className="w-4 h-4" />
            </a>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {INSTAGRAM_POSTS.map((post) => (
              <div
                key={post.id}
                className="bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden flex flex-col justify-between"
              >
                <div>
                  <div className="relative aspect-square bg-slate-950 flex items-center justify-center overflow-hidden">
                    <img
                      src={post.image}
                      alt={post.title}
                      className="w-full h-full object-contain p-2"
                      loading="lazy"
                    />
                    <span className="absolute top-2.5 left-2.5 px-2.5 py-1 rounded-md text-[10px] font-mono font-bold bg-pink-500 text-white shadow">
                      {post.status}
                    </span>
                    <span className="absolute top-2.5 right-2.5 px-2 py-1 rounded-md text-[10px] font-mono font-bold bg-slate-950/80 text-slate-200 border border-slate-700">
                      {post.marketplace}
                    </span>
                  </div>
                  <div className="p-4 space-y-2">
                    <h3 className="text-sm font-bold text-white">{post.title}</h3>
                    <div className="text-[11px] font-mono text-emerald-400">ASIN: {post.asin}</div>
                    <pre className="text-[11px] text-slate-300 bg-slate-950 border border-slate-800 rounded-xl p-3 whitespace-pre-wrap font-sans max-h-40 overflow-y-auto">
                      {post.caption}
                    </pre>
                  </div>
                </div>
                <div className="p-4 pt-0 flex flex-wrap gap-2">
                  <button
                    onClick={() => handleCopy(post.caption, `cap-${post.id}`)}
                    className="flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl text-xs font-bold bg-pink-500 hover:bg-pink-400 text-white transition"
                  >
                    {copiedId === `cap-${post.id}` ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                    <span>{copiedId === `cap-${post.id}` ? 'Legenda Copiada!' : 'Copiar Legenda'}</span>
                  </button>
                  <a
                    href={post.image}
                    download={`${post.asin}_instagram.png`}
                    className="inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl text-xs font-bold bg-slate-800 hover:bg-slate-700 text-slate-200 transition"
                    title="Baixar Arte"
                  >
                    <Download className="w-3.5 h-3.5" />
                  </a>
                  <a
                    href={post.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl text-xs font-bold bg-slate-800 hover:bg-slate-700 text-emerald-400 transition"
                    title="Ver na Amazon"
                  >
                    <Share2 className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* TAB 6: WHATSAPP OFICIAL (META CLOUD API) */}
      {activeTab === 'whatsapp' && (
        <div className="space-y-6">
          <div className="bg-gradient-to-r from-green-950/40 via-slate-900 to-slate-900 border border-green-500/30 rounded-2xl p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <span className="px-2.5 py-1 rounded-full text-[11px] font-mono font-bold bg-green-500/20 text-green-300 border border-green-500/30">
                  META WHATSAPP BUSINESS CLOUD API v21.0
                </span>
                {waStatus?.configured ? (
                  <span className="px-2.5 py-1 rounded-full text-[11px] font-mono font-bold bg-emerald-500/20 text-emerald-300 border border-emerald-500/30">
                    CONECTADO (ID: {waStatus.phoneNumberIdPreview})
                  </span>
                ) : (
                  <span className="px-2.5 py-1 rounded-full text-[11px] font-mono font-bold bg-amber-500/20 text-amber-300 border border-amber-500/30">
                    AGUARDANDO CHAVES DA META NA VERCEL
                  </span>
                )}
              </div>
              <h2 className="text-xl font-bold text-white mt-2 flex items-center gap-2">
                <MessageCircle className="w-5 h-5 text-green-400" />
                Central de Disparos WhatsApp Oficial
              </h2>
              <p className="text-xs text-slate-300 mt-1">
                Envie divulgações de livros, suplementos e produtos diretamente pelo servidor seguro (<code>/api/whatsapp/send</code>) conectado à API Oficial da Meta.
              </p>
            </div>
            <a
              href="https://developers.facebook.com/apps/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-bold bg-slate-800 hover:bg-slate-700 text-green-300 border border-green-500/30 transition shrink-0"
            >
              <span>Meta for Developers</span>
              <ExternalLink className="w-4 h-4" />
            </a>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            <div className="lg:col-span-7 bg-slate-900 border border-slate-800 rounded-2xl p-6 space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h3 className="text-base font-bold text-white">1. Mensagem da Campanha</h3>
                <div className="flex flex-wrap gap-1.5">
                  {WHATSAPP_CAMPAIGNS.map((camp) => (
                    <button
                      key={camp.id}
                      onClick={() => {
                        setWaMessage(camp.text);
                        setWaMode('text');
                      }}
                      className="px-2.5 py-1.5 rounded-lg text-[11px] font-bold bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 transition"
                    >
                      {camp.label}
                    </button>
                  ))}
                </div>
              </div>

              <div className="flex flex-wrap gap-3 text-xs pt-1">
                <label className="flex items-center gap-2 cursor-pointer bg-slate-950 border border-slate-800 px-3 py-2 rounded-xl">
                  <input
                    type="radio"
                    name="waMode"
                    checked={waMode === 'template_hello_world'}
                    onChange={() => setWaMode('template_hello_world')}
                    className="accent-green-500"
                  />
                  <span className="text-slate-200 font-semibold">
                    Teste Sandbox (Template <code>hello_world</code> Meta)
                  </span>
                </label>
                <label className="flex items-center gap-2 cursor-pointer bg-slate-950 border border-slate-800 px-3 py-2 rounded-xl">
                  <input
                    type="radio"
                    name="waMode"
                    checked={waMode === 'text'}
                    onChange={() => setWaMode('text')}
                    className="accent-green-500"
                  />
                  <span className="text-slate-200 font-semibold">
                    Texto Personalizado (Janela 24h / Produção)
                  </span>
                </label>
              </div>

              <textarea
                rows={9}
                value={waMessage}
                onChange={(e) => setWaMessage(e.target.value)}
                disabled={waMode === 'template_hello_world'}
                placeholder="Digite a mensagem para os clientes..."
                className="w-full rounded-xl bg-slate-950 border border-slate-800 p-3.5 text-xs text-slate-200 focus:outline-none focus:border-green-500 disabled:opacity-50"
              />
            </div>

            <div className="lg:col-span-5 bg-slate-900 border border-slate-800 rounded-2xl p-6 space-y-4 flex flex-col justify-between">
              <div className="space-y-4">
                <div>
                  <h3 className="text-base font-bold text-white">2. Números de Destino (com DDI + DDD)</h3>
                  <p className="text-xs text-slate-400 mt-1">
                    Um número por linha ou separados por vírgula (máx. 50 por lote). Ex: <code>5583999999999</code>
                  </p>
                </div>

                <textarea
                  rows={5}
                  value={waRecipients}
                  onChange={(e) => setWaRecipients(e.target.value)}
                  placeholder={'5583999999999\n5511988888888'}
                  className="w-full rounded-xl bg-slate-950 border border-slate-800 p-3 text-xs font-mono text-emerald-300 focus:outline-none focus:border-green-500"
                />

                {waError && (
                  <div className="p-3 rounded-xl bg-rose-500/15 border border-rose-500/30 text-xs text-rose-300 flex items-start gap-2">
                    <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5" />
                    <span>{waError}</span>
                  </div>
                )}

                {waLogs.length > 0 && (
                  <div className="space-y-1.5 max-h-36 overflow-y-auto bg-slate-950 border border-slate-800 rounded-xl p-3 text-[11px] font-mono">
                    {waLogs.map((log, i) => (
                      <div key={i} className="flex items-center justify-between gap-2">
                        <span className="text-slate-300">{log.to}</span>
                        {log.ok ? (
                          <span className="text-emerald-400">Enviado ✅ ({log.messageId?.slice(0, 12)}...)</span>
                        ) : (
                          <span className="text-rose-400">Erro: {log.error}</span>
                        )}
                      </div>
                    ))}
                  </div>
                )}
              </div>

              <button
                onClick={handleSendWhatsApp}
                disabled={waSending || !waRecipients.trim()}
                className="w-full inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl text-xs font-bold bg-green-500 hover:bg-green-400 disabled:opacity-50 text-slate-950 transition shadow-lg shadow-green-500/20"
              >
                <Send className="w-4 h-4" />
                <span>{waSending ? 'Enviando via Meta Cloud API...' : 'Enviar Mensagem via WhatsApp Oficial'}</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
