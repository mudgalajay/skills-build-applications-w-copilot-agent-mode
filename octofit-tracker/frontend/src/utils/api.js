function getCodespaceNameFromHostname(hostname) {
  if (!hostname) {
    return '';
  }

  const match = hostname.match(/^([a-z0-9-]+)-(5173|8000)\.app\.github\.dev$/i);
  return match ? match[1] : '';
}

export function getApiBaseUrl() {
  const env = typeof import.meta !== 'undefined' && import.meta.env ? import.meta.env : {};
  const processEnv = typeof process !== 'undefined' && process.env ? process.env : {};
  const codespaceName = (env.VITE_CODESPACE_NAME ?? processEnv.VITE_CODESPACE_NAME ?? '')
    .toString()
    .trim();

  if (codespaceName) {
    return `https://${codespaceName}-8000.app.github.dev`;
  }

  if (typeof window !== 'undefined' && window.location?.hostname) {
    const inferredCodespaceName = getCodespaceNameFromHostname(window.location.hostname);
    if (inferredCodespaceName) {
      return `https://${inferredCodespaceName}-8000.app.github.dev`;
    }

    if (window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1') {
      return 'http://localhost:8000';
    }

    return '';
  }

  return 'http://localhost:8000';
}

export function getApiUrl(path) {
  const normalizedPath = path.startsWith('/') ? path : `/${path}`;

  if (typeof import.meta !== 'undefined' && import.meta.env && import.meta.env.DEV) {
    return normalizedPath;
  }

  const baseUrl = getApiBaseUrl();
  return baseUrl ? `${baseUrl}${normalizedPath}` : normalizedPath;
}
