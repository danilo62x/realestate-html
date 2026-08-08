/* ===== Real-estate store — mirrors React useReStore + useFavoritesStore =====
   Properties / agents / leads / visits with CRUD (persist key "re-data").
   Favorites slugs persisted separately under "re-favorites". */
(function (global) {
  const STORAGE_KEY = 're-data';
  const FAV_KEY = 're-favorites';

  function clone(v) {
    return JSON.parse(JSON.stringify(v));
  }

  function slugify(title) {
    return title
      .toLowerCase()
      .normalize('NFD')
      .replace(/[̀-ͯ]/g, '')
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/(^-|-$)/g, '');
  }

  let state = {
    properties: clone(Data.PROPERTIES),
    agents: clone(Data.AGENTS),
    leads: clone(Data.LEADS),
    visits: clone(Data.VISITS),
  };

  const listeners = new Set();
  let seq = 1000;
  const nextId = () => ++seq;

  function load() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const p = JSON.parse(raw);
        state = {
          properties: p.properties || state.properties,
          agents: p.agents || state.agents,
          leads: p.leads || state.leads,
          visits: p.visits || state.visits,
        };
        const maxId = Math.max(
          0,
          ...state.properties.map((x) => x.id),
          ...state.agents.map((x) => x.id),
          ...state.leads.map((x) => x.id),
          ...state.visits.map((x) => x.id)
        );
        if (maxId >= seq) seq = maxId + 1;
      }
    } catch (_) {}
  }

  function persist() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (_) {}
  }

  function emit() {
    persist();
    listeners.forEach((cb) => cb(state));
  }

  function get() {
    return state;
  }
  function subscribe(cb) {
    listeners.add(cb);
    return () => listeners.delete(cb);
  }

  // ---- Properties ----
  function addProperty(p) {
    const id = nextId();
    const property = {
      ...p,
      id,
      slug: `${slugify(p.title)}-${id}`,
      views: 0,
      photos: p.photos != null ? p.photos : 4,
      createdAt: new Date().toISOString().slice(0, 10),
    };
    state.properties = [property, ...state.properties];
    emit();
    return property;
  }
  function updateProperty(id, patch) {
    state.properties = state.properties.map((p) => (p.id === id ? { ...p, ...patch } : p));
    emit();
  }
  function removeProperty(id) {
    state.properties = state.properties.filter((p) => p.id !== id);
    emit();
  }

  // ---- Leads ----
  function addLead(l) {
    const id = nextId();
    const lead = { ...l, id, createdAt: new Date().toISOString() };
    state.leads = [lead, ...state.leads];
    emit();
    return lead;
  }
  function updateLeadStatus(id, status) {
    state.leads = state.leads.map((l) => (l.id === id ? { ...l, status } : l));
    emit();
  }
  function removeLead(id) {
    state.leads = state.leads.filter((l) => l.id !== id);
    emit();
  }

  // ---- Visits ----
  function addVisit(v) {
    const id = nextId();
    const visit = { ...v, id };
    state.visits = [visit, ...state.visits];
    emit();
    return visit;
  }
  function updateVisitStatus(id, status) {
    state.visits = state.visits.map((v) => (v.id === id ? { ...v, status } : v));
    emit();
  }

  function reset() {
    state = {
      properties: clone(Data.PROPERTIES),
      agents: clone(Data.AGENTS),
      leads: clone(Data.LEADS),
      visits: clone(Data.VISITS),
    };
    emit();
  }

  load();

  // ---- Favorites (separate store, key "re-favorites") ----
  let favSlugs = [];
  const favListeners = new Set();
  try {
    const raw = localStorage.getItem(FAV_KEY);
    if (raw) {
      const p = JSON.parse(raw);
      favSlugs = Array.isArray(p) ? p : p.slugs || [];
    }
  } catch (_) {}

  function favPersist() {
    try {
      localStorage.setItem(FAV_KEY, JSON.stringify({ slugs: favSlugs }));
    } catch (_) {}
  }
  function favEmit() {
    favPersist();
    favListeners.forEach((cb) => cb(favSlugs));
  }
  function isFavorite(slug) {
    return favSlugs.includes(slug);
  }
  function toggleFavorite(slug) {
    favSlugs = favSlugs.includes(slug) ? favSlugs.filter((s) => s !== slug) : [...favSlugs, slug];
    favEmit();
  }
  function clearFavorites() {
    favSlugs = [];
    favEmit();
  }
  function favoriteSlugs() {
    return favSlugs;
  }
  function subscribeFavorites(cb) {
    favListeners.add(cb);
    return () => favListeners.delete(cb);
  }

  global.Re = {
    get,
    subscribe,
    addProperty,
    updateProperty,
    removeProperty,
    addLead,
    updateLeadStatus,
    removeLead,
    addVisit,
    updateVisitStatus,
    reset,
    // favorites
    isFavorite,
    toggleFavorite,
    clearFavorites,
    favoriteSlugs,
    subscribeFavorites,
  };
})(window);
