/* ===== Mock data + format helpers — ports React src/data/mock.ts + lib/format.ts =====
   i18n keys render translated labels; raw values (titles, prices, names) live here. */
(function (global) {
  // Curated Unsplash sets by theme (IDs verificados). Placeholders que casam
  // com o conteúdo: imóveis mostram casas/apartamentos, corretores mostram
  // pessoas, bairros mostram a cidade. Determinístico por seed.
  const IMG = {
    property: ['1568605114967-8130f3a36994', '1564013799919-ab600027ffc6', '1512917774080-9991f1c4c750', '1502672260266-1c1ef2d93688', '1493809842364-78817add7ffb', '1505691938895-1758d7feb511', '1522708323590-d24dbb6b0267', '1560448204-e02f11c3d0e2', '1560185007-cde436f6a4d0', '1570129477492-45c003edd2be', '1480074568708-e7b720bb3f09', '1484154218962-a197022b5858'],
    people: ['1500648767791-00dcc994a43e', '1494790108377-be9c29b29330', '1507003211169-0a1dd7228f2d', '1438761681033-6461ffad8d80', '1633332755192-727a05c4013d', '1573496359142-b8d87734a5a2'],
    city: ['1477959858617-67f85cf4f1df', '1496568816309-51d7c20e3b21', '1480714378408-67cf0d13bc1b'],
  };
  function imgHash(s) { s = String(s); var h = 0; for (var i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) >>> 0; return h; }
  function imgCategory(seed) {
    var s = String(seed).toLowerCase();
    if (/agent|client|user|person|team|member|author|testi|review|avatar|profile|staff/.test(s)) return 'people';
    if (/hero-cidade|city|skyline|neighbor|hood|bairro/.test(s)) return 'city';
    return 'property';
  }
  function unsplash(id, w, h) {
    return `https://images.unsplash.com/photo-${id}?w=${w}&h=${h}&fit=crop&q=70&auto=format`;
  }
  /** Photo URL relevante ao conteúdo (determinístico via slug + index). */
  function photoUrl(slug, i, w, h) {
    w = w || 800;
    h = h || 600;
    var ids = IMG[imgCategory(slug)] || IMG.property;
    return unsplash(ids[imgHash(slug + '-' + (i || 0)) % ids.length], w, h);
  }

  const av = (seed) => unsplash(IMG.people[imgHash('agent-' + seed) % IMG.people.length], 120, 120);

  const AGENTS = [
    { id: 1, name: 'Carla Menezes', avatar: av(1), phone: '+55 11 98800-1001', email: 'carla@imob.com', creci: 'CRECI-SP 112.233', role: 'agentRoles.luxury' },
    { id: 2, name: 'Rafael Tavares', avatar: av(2), phone: '+55 11 98800-1002', email: 'rafael@imob.com', creci: 'CRECI-SP 145.876', role: 'agentRoles.residential' },
    { id: 3, name: 'Beatriz Alves', avatar: av(3), phone: '+55 11 98800-1003', email: 'beatriz@imob.com', creci: 'CRECI-SP 167.540', role: 'agentRoles.commercial' },
    { id: 4, name: 'Diego Faria', avatar: av(4), phone: '+55 11 98800-1004', email: 'diego@imob.com', creci: 'CRECI-SP 189.221', role: 'agentRoles.rentals' },
    { id: 5, name: 'Marina Costa', avatar: av(5), phone: '+55 11 98800-1005', email: 'marina@imob.com', creci: 'CRECI-SP 201.778', role: 'agentRoles.land' },
  ];

  const AMEN = {
    pool: 'pool', gym: 'gym', garden: 'garden', balcony: 'balcony', barbecue: 'barbecue',
    furnished: 'furnished', security: 'security', elevator: 'elevator', petFriendly: 'petFriendly',
    playground: 'playground', concierge: 'concierge', solar: 'solar', acClimate: 'acClimate', laundry: 'laundry',
  };

  const PROPERTIES = [
    {
      id: 1, slug: 'casa-jardins-luxo', title: 'Casa de alto padrão nos Jardins', type: 'casa', purpose: 'venda',
      status: 'disponivel', price: 4850000, condo: 0, iptu: 18000, bedrooms: 5, bathrooms: 6, parking: 4, area: 620,
      address: 'Rua Estados Unidos, 1200', neighborhood: 'Jardins', city: 'São Paulo', state: 'SP', lat: -23.5689, lng: -46.6699,
      description: 'Residência exclusiva com acabamento premium, jardim paisagístico e piscina aquecida. Espaço gourmet integrado e adega climatizada.',
      amenities: [AMEN.pool, AMEN.garden, AMEN.barbecue, AMEN.security, AMEN.solar, AMEN.acClimate], photos: 5, agentId: 1, featured: true, views: 1840, createdAt: '2026-04-12',
    },
    {
      id: 2, slug: 'apto-pinheiros-moderno', title: 'Apartamento moderno em Pinheiros', type: 'apartamento', purpose: 'venda',
      status: 'disponivel', price: 1320000, condo: 1450, iptu: 4200, bedrooms: 3, bathrooms: 2, parking: 2, area: 110,
      address: 'Rua dos Pinheiros, 540', neighborhood: 'Pinheiros', city: 'São Paulo', state: 'SP', lat: -23.5648, lng: -46.6943,
      description: 'Apartamento reformado com varanda gourmet, próximo ao metrô. Condomínio com lazer completo e portaria 24h.',
      amenities: [AMEN.balcony, AMEN.gym, AMEN.pool, AMEN.elevator, AMEN.concierge], photos: 5, agentId: 2, featured: true, views: 1320, createdAt: '2026-04-20',
    },
    {
      id: 3, slug: 'apto-vila-mariana-aluguel', title: 'Apartamento aconchegante na Vila Mariana', type: 'apartamento', purpose: 'aluguel',
      status: 'disponivel', price: 4200, condo: 780, iptu: 1200, bedrooms: 2, bathrooms: 1, parking: 1, area: 68,
      address: 'Rua Domingos de Morais, 980', neighborhood: 'Vila Mariana', city: 'São Paulo', state: 'SP', lat: -23.5895, lng: -46.6347,
      description: 'Mobiliado e pronto para morar, a 300m do metrô. Ideal para quem busca praticidade e boa localização.',
      amenities: [AMEN.furnished, AMEN.elevator, AMEN.laundry, AMEN.petFriendly], photos: 4, agentId: 4, featured: true, views: 980, createdAt: '2026-05-02',
    },
    {
      id: 4, slug: 'sala-comercial-faria-lima', title: 'Sala comercial na Faria Lima', type: 'comercial', purpose: 'aluguel',
      status: 'disponivel', price: 12500, condo: 3200, iptu: 2800, bedrooms: 0, bathrooms: 2, parking: 3, area: 180,
      address: 'Av. Brigadeiro Faria Lima, 3400', neighborhood: 'Itaim Bibi', city: 'São Paulo', state: 'SP', lat: -23.5853, lng: -46.6816,
      description: 'Conjunto comercial em torre AAA, piso elevado, ar-condicionado central e vista panorâmica.',
      amenities: [AMEN.acClimate, AMEN.elevator, AMEN.security, AMEN.concierge], photos: 4, agentId: 3, featured: true, views: 640, createdAt: '2026-05-08',
    },
    {
      id: 5, slug: 'terreno-alphaville', title: 'Terreno em condomínio em Alphaville', type: 'terreno', purpose: 'venda',
      status: 'disponivel', price: 980000, condo: 650, iptu: 3400, bedrooms: 0, bathrooms: 0, parking: 0, area: 450,
      address: 'Alameda das Acácias, 77', neighborhood: 'Alphaville', city: 'Barueri', state: 'SP', lat: -23.5085, lng: -46.8519,
      description: 'Terreno plano em condomínio fechado de alto padrão, com infraestrutura completa e segurança 24h.',
      amenities: [AMEN.security, AMEN.playground], photos: 3, agentId: 5, featured: false, views: 420, createdAt: '2026-04-28',
    },
    {
      id: 6, slug: 'casa-morumbi-piscina', title: 'Casa com piscina no Morumbi', type: 'casa', purpose: 'venda',
      status: 'reservado', price: 2780000, condo: 0, iptu: 9800, bedrooms: 4, bathrooms: 4, parking: 3, area: 380,
      address: 'Rua Doutor Flávio Américo Maurano, 210', neighborhood: 'Morumbi', city: 'São Paulo', state: 'SP', lat: -23.6022, lng: -46.7219,
      description: 'Casa em rua tranquila com amplo jardim, piscina e espaço gourmet. Suíte master com closet.',
      amenities: [AMEN.pool, AMEN.garden, AMEN.barbecue, AMEN.petFriendly, AMEN.security], photos: 5, agentId: 1, featured: true, views: 1110, createdAt: '2026-03-30',
    },
    {
      id: 7, slug: 'apto-moema-cobertura', title: 'Cobertura duplex em Moema', type: 'apartamento', purpose: 'venda',
      status: 'disponivel', price: 3450000, condo: 2600, iptu: 8200, bedrooms: 4, bathrooms: 5, parking: 4, area: 290,
      address: 'Alameda dos Maracatins, 1500', neighborhood: 'Moema', city: 'São Paulo', state: 'SP', lat: -23.6035, lng: -46.6628,
      description: 'Cobertura com terraço, piscina privativa e vista para o parque. Lazer de clube no condomínio.',
      amenities: [AMEN.pool, AMEN.gym, AMEN.balcony, AMEN.barbecue, AMEN.concierge, AMEN.elevator], photos: 5, agentId: 1, featured: true, views: 1530, createdAt: '2026-05-12',
    },
    {
      id: 8, slug: 'apto-tatuape-2dorm', title: 'Apartamento 2 dormitórios no Tatuapé', type: 'apartamento', purpose: 'venda',
      status: 'disponivel', price: 690000, condo: 620, iptu: 1900, bedrooms: 2, bathrooms: 2, parking: 1, area: 62,
      address: 'Rua Tuiuti, 850', neighborhood: 'Tatuapé', city: 'São Paulo', state: 'SP', lat: -23.5403, lng: -46.5766,
      description: 'Apartamento novo, plantas inteligentes e lazer completo. Ótimo custo-benefício perto do metrô.',
      amenities: [AMEN.gym, AMEN.pool, AMEN.playground, AMEN.elevator], photos: 4, agentId: 2, featured: false, views: 760, createdAt: '2026-05-15',
    },
    {
      id: 9, slug: 'galpao-comercial-barra-funda', title: 'Galpão logístico na Barra Funda', type: 'comercial', purpose: 'aluguel',
      status: 'disponivel', price: 28000, condo: 0, iptu: 6400, bedrooms: 0, bathrooms: 3, parking: 8, area: 1200,
      address: 'Rua Sousa Lima, 320', neighborhood: 'Barra Funda', city: 'São Paulo', state: 'SP', lat: -23.5258, lng: -46.6664,
      description: 'Galpão com pé-direito alto, doca de carga e escritório administrativo. Fácil acesso às marginais.',
      amenities: [AMEN.security, AMEN.acClimate], photos: 3, agentId: 3, featured: false, views: 380, createdAt: '2026-04-05',
    },
    {
      id: 10, slug: 'casa-perdizes-vila', title: 'Casa de vila em Perdizes', type: 'casa', purpose: 'aluguel',
      status: 'disponivel', price: 8500, condo: 0, iptu: 3200, bedrooms: 3, bathrooms: 3, parking: 2, area: 210,
      address: 'Rua Cardoso de Almeida, 1100', neighborhood: 'Perdizes', city: 'São Paulo', state: 'SP', lat: -23.5366, lng: -46.6772,
      description: 'Charmosa casa de vila com quintal e churrasqueira, em rua arborizada e tranquila.',
      amenities: [AMEN.garden, AMEN.barbecue, AMEN.petFriendly], photos: 4, agentId: 4, featured: false, views: 540, createdAt: '2026-05-18',
    },
    {
      id: 11, slug: 'apto-brooklin-studio', title: 'Studio compacto no Brooklin', type: 'apartamento', purpose: 'aluguel',
      status: 'disponivel', price: 3100, condo: 540, iptu: 980, bedrooms: 1, bathrooms: 1, parking: 1, area: 38,
      address: 'Rua Nova York, 460', neighborhood: 'Brooklin', city: 'São Paulo', state: 'SP', lat: -23.6112, lng: -46.6868,
      description: 'Studio mobiliado em prédio com coworking e academia. Perfeito para profissionais.',
      amenities: [AMEN.furnished, AMEN.gym, AMEN.elevator, AMEN.laundry], photos: 4, agentId: 4, featured: false, views: 690, createdAt: '2026-05-20',
    },
    {
      id: 12, slug: 'casa-granja-viana-condominio', title: 'Casa em condomínio na Granja Viana', type: 'casa', purpose: 'venda',
      status: 'disponivel', price: 1950000, condo: 980, iptu: 5600, bedrooms: 4, bathrooms: 4, parking: 4, area: 340,
      address: 'Estrada do Capuava, 4500', neighborhood: 'Granja Viana', city: 'Cotia', state: 'SP', lat: -23.5982, lng: -46.8421,
      description: 'Casa térrea cercada por verde, com piscina e amplo living. Condomínio com clube e segurança.',
      amenities: [AMEN.pool, AMEN.garden, AMEN.barbecue, AMEN.security, AMEN.playground], photos: 5, agentId: 5, featured: true, views: 870, createdAt: '2026-04-22',
    },
    {
      id: 13, slug: 'apto-higienopolis-classico', title: 'Apartamento clássico em Higienópolis', type: 'apartamento', purpose: 'venda',
      status: 'vendido', price: 1680000, condo: 1900, iptu: 5100, bedrooms: 3, bathrooms: 3, parking: 2, area: 165,
      address: 'Av. Higienópolis, 600', neighborhood: 'Higienópolis', city: 'São Paulo', state: 'SP', lat: -23.5418, lng: -46.6573,
      description: 'Apartamento amplo em edifício tradicional, com hall social e dependências completas.',
      amenities: [AMEN.elevator, AMEN.concierge, AMEN.balcony], photos: 4, agentId: 2, featured: false, views: 1020, createdAt: '2026-03-18',
    },
    {
      id: 14, slug: 'loja-comercial-centro', title: 'Loja de rua no Centro', type: 'comercial', purpose: 'venda',
      status: 'disponivel', price: 850000, condo: 0, iptu: 4200, bedrooms: 0, bathrooms: 1, parking: 0, area: 95,
      address: 'Rua 25 de Março, 1000', neighborhood: 'Centro', city: 'São Paulo', state: 'SP', lat: -23.5431, lng: -46.6291,
      description: 'Loja com grande vitrine em região de alto fluxo. Excelente para varejo e franquias.',
      amenities: [AMEN.security], photos: 3, agentId: 3, featured: false, views: 310, createdAt: '2026-05-06',
    },
    {
      id: 15, slug: 'terreno-cotia-residencial', title: 'Terreno residencial em Cotia', type: 'terreno', purpose: 'venda',
      status: 'disponivel', price: 420000, condo: 0, iptu: 1400, bedrooms: 0, bathrooms: 0, parking: 0, area: 300,
      address: 'Rua das Hortênsias, 88', neighborhood: 'Jardim Nomura', city: 'Cotia', state: 'SP', lat: -23.6038, lng: -46.9192,
      description: 'Terreno plano e regular, pronto para construir, em bairro residencial em crescimento.',
      amenities: [], photos: 3, agentId: 5, featured: false, views: 250, createdAt: '2026-05-10',
    },
    {
      id: 16, slug: 'apto-itaim-garden', title: 'Garden no Itaim Bibi', type: 'apartamento', purpose: 'venda',
      status: 'disponivel', price: 2240000, condo: 2100, iptu: 6800, bedrooms: 3, bathrooms: 4, parking: 3, area: 185,
      address: 'Rua João Cachoeira, 700', neighborhood: 'Itaim Bibi', city: 'São Paulo', state: 'SP', lat: -23.5836, lng: -46.6753,
      description: 'Garden com quintal privativo e churrasqueira, em condomínio boutique com lazer completo.',
      amenities: [AMEN.garden, AMEN.barbecue, AMEN.gym, AMEN.pool, AMEN.concierge, AMEN.petFriendly], photos: 5, agentId: 1, featured: true, views: 1290, createdAt: '2026-05-22',
    },
  ];

  const LEADS = [
    { id: 1, name: 'João Pereira', email: 'joao.pereira@email.com', phone: '+55 11 99100-2001', propertyId: 2, status: 'novo', source: 'leadSources.portal', message: 'Tenho interesse em visitar o apartamento. Aceita financiamento?', createdAt: '2026-05-28T09:20:00' },
    { id: 2, name: 'Fernanda Lima', email: 'fernanda.lima@email.com', phone: '+55 11 99100-2002', propertyId: 7, status: 'contatado', source: 'leadSources.site', message: 'Gostaria de saber o valor do condomínio e regras para pets.', createdAt: '2026-05-27T14:05:00' },
    { id: 3, name: 'Marcos Andrade', email: 'marcos.andrade@email.com', phone: '+55 11 99100-2003', propertyId: 1, status: 'qualificado', source: 'leadSources.referral', message: 'Cliente com pagamento à vista, quer agendar visita esta semana.', createdAt: '2026-05-26T11:40:00' },
    { id: 4, name: 'Patrícia Gomes', email: 'patricia.gomes@email.com', phone: '+55 11 99100-2004', propertyId: 3, status: 'novo', source: 'leadSources.portal', message: 'O imóvel ainda está disponível para locação?', createdAt: '2026-05-28T16:30:00' },
    { id: 5, name: 'Ricardo Souza', email: 'ricardo.souza@email.com', phone: '+55 11 99100-2005', propertyId: 4, status: 'contatado', source: 'leadSources.social', message: 'Procuro sala comercial para escritório de advocacia.', createdAt: '2026-05-25T10:15:00' },
    { id: 6, name: 'Aline Martins', email: 'aline.martins@email.com', phone: '+55 11 99100-2006', propertyId: 16, status: 'qualificado', source: 'leadSources.site', message: 'Adorei o garden! Posso visitar no sábado de manhã?', createdAt: '2026-05-27T08:50:00' },
    { id: 7, name: 'Bruno Carvalho', email: 'bruno.carvalho@email.com', phone: '+55 11 99100-2007', propertyId: 12, status: 'fechado', source: 'leadSources.referral', message: 'Proposta aceita, aguardando documentação.', createdAt: '2026-05-20T13:25:00' },
    { id: 8, name: 'Camila Rocha', email: 'camila.rocha@email.com', phone: '+55 11 99100-2008', propertyId: null, status: 'novo', source: 'leadSources.site', message: 'Procuro apartamento de 2 quartos na zona sul até R$ 800 mil.', createdAt: '2026-05-28T18:10:00' },
    { id: 9, name: 'Eduardo Nunes', email: 'eduardo.nunes@email.com', phone: '+55 11 99100-2009', propertyId: 9, status: 'perdido', source: 'leadSources.portal', message: 'Optou por outro galpão mais próximo.', createdAt: '2026-05-18T09:00:00' },
    { id: 10, name: 'Tatiane Dias', email: 'tatiane.dias@email.com', phone: '+55 11 99100-2010', propertyId: 11, status: 'contatado', source: 'leadSources.social', message: 'Studio é mobiliado mesmo? Qual o prazo mínimo de contrato?', createdAt: '2026-05-26T17:45:00' },
  ];

  const VISITS = [
    { id: 1, propertyId: 1, leadId: 3, datetime: '2026-05-30T10:00:00', status: 'confirmada', notes: 'Cliente VIP, pagamento à vista.' },
    { id: 2, propertyId: 16, leadId: 6, datetime: '2026-05-31T09:30:00', status: 'agendada', notes: 'Confirmar na véspera.' },
    { id: 3, propertyId: 2, leadId: 1, datetime: '2026-05-30T15:00:00', status: 'agendada', notes: '' },
    { id: 4, propertyId: 7, leadId: 2, datetime: '2026-06-01T11:00:00', status: 'agendada', notes: 'Levar planta do imóvel.' },
    { id: 5, propertyId: 4, leadId: 5, datetime: '2026-05-29T14:00:00', status: 'realizada', notes: 'Gostou, vai pensar.' },
    { id: 6, propertyId: 3, leadId: 4, datetime: '2026-06-02T16:30:00', status: 'agendada', notes: '' },
    { id: 7, propertyId: 12, leadId: 7, datetime: '2026-05-24T10:00:00', status: 'realizada', notes: 'Fechou negócio.' },
    { id: 8, propertyId: 11, leadId: 10, datetime: '2026-05-28T18:00:00', status: 'cancelada', notes: 'Lead remarcou.' },
  ];

  // ---- Dashboard chart series (mock) ----
  const VISITS_LEADS_SERIES = {
    categories: ['Jan', 'Fev', 'Mar', 'Abr', 'Mai'],
    visits: [18, 24, 31, 28, 39],
    leads: [22, 30, 28, 41, 47],
  };

  // ---- Format helpers (port of lib/format.ts) ----
  const LOCALE_MAP = {
    'pt-BR': { locale: 'pt-BR', currency: 'BRL' },
    en: { locale: 'en-US', currency: 'USD' },
    es: { locale: 'es-ES', currency: 'EUR' },
  };

  function cfgFor(lang) {
    return LOCALE_MAP[lang || 'pt-BR'] || LOCALE_MAP['pt-BR'];
  }

  function formatCurrency(value, lang) {
    const cfg = cfgFor(lang);
    return new Intl.NumberFormat(cfg.locale, { style: 'currency', currency: cfg.currency, maximumFractionDigits: 0 }).format(value);
  }
  function formatCompact(value, lang) {
    const cfg = cfgFor(lang);
    return new Intl.NumberFormat(cfg.locale, { notation: 'compact', maximumFractionDigits: 1 }).format(value);
  }
  function formatNumber(value, lang) {
    return new Intl.NumberFormat(cfgFor(lang).locale).format(value);
  }
  function formatDate(iso, lang) {
    return new Intl.DateTimeFormat(cfgFor(lang).locale, { dateStyle: 'medium' }).format(new Date(iso));
  }
  function formatDateTime(iso, lang) {
    return new Intl.DateTimeFormat(cfgFor(lang).locale, { dateStyle: 'medium', timeStyle: 'short' }).format(new Date(iso));
  }
  function formatTime(iso, lang) {
    return new Intl.DateTimeFormat(cfgFor(lang).locale, { timeStyle: 'short' }).format(new Date(iso));
  }
  function fromNow(iso, lang) {
    const rtf = new Intl.RelativeTimeFormat(cfgFor(lang).locale, { numeric: 'auto' });
    const diff = Date.now() - new Date(iso).getTime();
    const mins = Math.round(diff / 60000);
    if (Math.abs(mins) < 60) return rtf.format(-mins, 'minute');
    const hours = Math.round(mins / 60);
    if (Math.abs(hours) < 24) return rtf.format(-hours, 'hour');
    const days = Math.round(hours / 24);
    return rtf.format(-days, 'day');
  }

  global.Data = {
    photoUrl,
    AGENTS,
    PROPERTIES,
    LEADS,
    VISITS,
    VISITS_LEADS_SERIES,
    formatCurrency,
    formatCompact,
    formatNumber,
    formatDate,
    formatDateTime,
    formatTime,
    fromNow,
  };
})(window);
