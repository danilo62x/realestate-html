/* ===== Query helpers — property search/filter/sort/paginate + dashboard metrics =====
   Ports React src/data/query.ts. */
(function (global) {
  // ---- Property search / filter / sort ----
  function searchProperties(list, query) {
    const q = (query || '').trim().toLowerCase();
    if (!q) return list;
    return list.filter(
      (p) =>
        p.title.toLowerCase().includes(q) ||
        p.neighborhood.toLowerCase().includes(q) ||
        p.city.toLowerCase().includes(q) ||
        p.address.toLowerCase().includes(q)
    );
  }

  function filterProperties(list, f) {
    f = f || {};
    let out = list;
    if (f.query) out = searchProperties(out, f.query);
    if (f.purpose) out = out.filter((p) => p.purpose === f.purpose);
    if (f.type) out = out.filter((p) => p.type === f.type);
    if (f.neighborhood) out = out.filter((p) => p.neighborhood === f.neighborhood);
    if (f.minPrice != null) out = out.filter((p) => p.price >= f.minPrice);
    if (f.maxPrice != null) out = out.filter((p) => p.price <= f.maxPrice);
    if (f.bedrooms) out = out.filter((p) => p.bedrooms >= f.bedrooms);
    if (f.bathrooms) out = out.filter((p) => p.bathrooms >= f.bathrooms);
    if (f.parking) out = out.filter((p) => p.parking >= f.parking);
    if (f.minArea) out = out.filter((p) => p.area >= f.minArea);
    return out;
  }

  function sortProperties(list, key) {
    const out = [...list];
    switch (key) {
      case 'price-asc':
        return out.sort((a, b) => a.price - b.price);
      case 'price-desc':
        return out.sort((a, b) => b.price - a.price);
      case 'area-desc':
        return out.sort((a, b) => b.area - a.area);
      case 'recent':
        return out.sort((a, b) => +new Date(b.createdAt) - +new Date(a.createdAt));
      case 'relevance':
      default:
        return out.sort((a, b) => Number(b.featured) - Number(a.featured) || b.views - a.views);
    }
  }

  function paginate(list, page, pageSize) {
    const total = list.length;
    const pageCount = Math.max(1, Math.ceil(total / pageSize));
    const safe = Math.min(Math.max(1, page), pageCount);
    const start = (safe - 1) * pageSize;
    return { items: list.slice(start, start + pageSize), page: safe, pageCount, total };
  }

  // ---- Lookups ----
  function findBySlug(list, slug) {
    return list.find((p) => p.slug === slug);
  }
  function agentById(agents, id) {
    return agents.find((a) => a.id === id);
  }
  function propertyById(list, id) {
    if (id == null) return undefined;
    return list.find((p) => p.id === id);
  }
  function leadById(leads, id) {
    return leads.find((l) => l.id === id);
  }

  /** Properties similar to the given one (same type or neighborhood). */
  function similarProperties(list, p, limit) {
    limit = limit || 3;
    return list
      .filter((x) => x.id !== p.id && (x.type === p.type || x.neighborhood === p.neighborhood))
      .sort((a, b) => Number(a.neighborhood !== p.neighborhood) - Number(b.neighborhood !== p.neighborhood))
      .slice(0, limit);
  }

  function uniqueNeighborhoods(list) {
    return Array.from(new Set(list.map((p) => p.neighborhood))).sort();
  }

  // ---- Dashboard metrics ----
  function computeMetrics(properties, leads, visits) {
    return {
      activeProperties: properties.filter((p) => p.status === 'disponivel').length,
      newLeads: leads.filter((l) => l.status === 'novo').length,
      scheduledVisits: visits.filter((v) => v.status === 'agendada' || v.status === 'confirmada').length,
      totalViews: properties.reduce((s, p) => s + p.views, 0),
    };
  }

  function countByType(properties) {
    const out = { casa: 0, apartamento: 0, comercial: 0, terreno: 0 };
    for (const p of properties) out[p.type]++;
    return out;
  }

  function countByStatus(properties) {
    return {
      disponivel: properties.filter((p) => p.status === 'disponivel').length,
      reservado: properties.filter((p) => p.status === 'reservado').length,
      vendido: properties.filter((p) => p.status === 'vendido').length,
    };
  }

  function isToday(iso) {
    const d = new Date(iso);
    const now = new Date();
    return d.toDateString() === now.toDateString();
  }

  global.Query = {
    searchProperties,
    filterProperties,
    sortProperties,
    paginate,
    findBySlug,
    agentById,
    propertyById,
    leadById,
    similarProperties,
    uniqueNeighborhoods,
    computeMetrics,
    countByType,
    countByStatus,
    isToday,
  };
})(window);
