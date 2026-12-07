/**
 * Builds a deep link URL for a meal using the provided base URL
 * (for example "rasa://" or an Expo Go base URL like "exp://192.168.1.5:8081/--/").
 */
export function buildMealLink(id: string, baseUrl: string): string {
  const cleanId = encodeURIComponent(id.trim());
  const trimmedBase = baseUrl.trim();

  if (trimmedBase.endsWith('://')) {
    return `${trimmedBase}meal/${cleanId}`;
  }

  const normalizedBase = trimmedBase.replace(/\/+$/, '');
  return `${normalizedBase}/meal/${cleanId}`;
}

/**
 * Parses a Rasa custom scheme link (rasa://meal/<id>) or an Expo Go deep link
 * (exp://<host>/--/meal/<id>) and returns the meal id, or null if invalid.
 */
export function parseMealLink(url: string | null | undefined): string | null {
  if (!url || typeof url !== 'string') {
    return null;
  }

  const withoutHash = url.split('#')[0] ?? '';
  const withoutQuery = withoutHash.split('?')[0] ?? '';
  const normalized = withoutQuery.trim().replace(/\/+$/, '');

  if (!normalized) {
    return null;
  }

  const rasaMatch = normalized.match(/^rasa:\/\/meal\/([^/]+)$/i);
  const expoGoMatch = normalized.match(/^exp:\/\/[^/]+(?:\/--)?\/meal\/([^/]+)$/i);
  const rawId = rasaMatch?.[1] ?? expoGoMatch?.[1];

  if (!rawId) {
    return null;
  }

  try {
    const decoded = decodeURIComponent(rawId).trim();
    return decoded.length > 0 ? decoded : null;
  } catch {
    return null;
  }
}
