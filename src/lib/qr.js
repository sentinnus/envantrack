export function assetDetailUrl(assetId) {
  const baseUrl = new URL(import.meta.env.BASE_URL, window.location.origin);
  return new URL(`varlik/${encodeURIComponent(assetId)}`, baseUrl).toString();
}

export function assetIdFromQr(value) {
  try {
    const url = new URL(value);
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
