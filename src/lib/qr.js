export function assetDetailUrl(assetId, view = null) {
  const baseUrl = new URL(import.meta.env.BASE_URL, window.location.origin);
  const url = new URL(`varlik/${encodeURIComponent(assetId)}`, baseUrl);
  if (view) url.searchParams.set('gorunum', view);
  return url.toString();
}

export function assetMaintenanceUrl(assetId) {
  const baseUrl = new URL(import.meta.env.BASE_URL, window.location.origin);
  const url = new URL('bakim', baseUrl);
  url.searchParams.set('varlik', String(assetId));
  return url.toString();
}

export function assetIdFromQr(value) {
  try {
    const url = new URL(value);
    const maintenanceAssetId = url.searchParams.get('varlik');
    if (maintenanceAssetId) return maintenanceAssetId;
    const basePath = new URL(import.meta.env.BASE_URL, window.location.origin).pathname;
    const prefix = `${basePath}varlik/`;

    if (url.origin !== window.location.origin || !url.pathname.startsWith(prefix)) {
      return null;
    }

    const encodedId = url.pathname.slice(prefix.length).split('/')[0];
    return encodedId ? decodeURIComponent(encodedId) : null;
  } catch {
    return null;
  }
}
