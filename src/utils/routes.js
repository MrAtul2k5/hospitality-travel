const validModes = new Set(['travel', 'hospitality']);

export function readRoute(hash = window.location.hash) {
  const [mode, page, detailId] = hash.replace(/^#\/?/, '').split('/');
  if (mode === 'auth') {
    return { mode, page: page === 'signup' ? 'signup' : 'login', detailId: null };
  }
  if (!validModes.has(mode)) {
    return { mode: 'travel', page: 'overview', detailId: null };
  }

  return {
    mode,
    page: page || 'overview',
    detailId: detailId || null,
  };
}

export function createRouteHash(mode, page = 'overview', detailId) {
  const detail = detailId ? `/${encodeURIComponent(detailId)}` : '';
  return `#/${mode}/${page}${detail}`;
}
