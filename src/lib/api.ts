export interface InternetSearchResult {
  title: string;
  url: string;
  snippet: string;
}

/**
 * Minimal internet search helper.
 * - Works only when online.
 * - Uses jina.ai reader endpoint as a lightweight fetch/read proxy.
 * - Returns a user-safe message when offline or on failure.
 */
export async function internetSearch(query: string): Promise<InternetSearchResult[] | string> {
  if (typeof navigator !== 'undefined' && !navigator.onLine) {
    return 'Offline: web search needs an internet connection. The app itself still works offline.';
  }

  const trimmed = query.trim();
  if (!trimmed) return 'Please enter a search query.';

  try {
    const target = `https://duckduckgo.com/html/?q=${encodeURIComponent(trimmed)}`;
    const response = await fetch(`https://r.jina.ai/http://${target.replace(/^https?:\/\//, '')}`, {
      method: 'GET',
      headers: { Accept: 'text/plain,application/json;q=0.9,*/*;q=0.8' },
    });

    if (!response.ok) {
      return 'Search is unavailable right now. Please try again when online.';
    }

    const text = await response.text();
    const lines = text
      .split('\n')
      .map((l) => l.trim())
      .filter((l) => l.length > 30 && !l.startsWith('http'));

    const results: InternetSearchResult[] = lines.slice(0, 5).map((line, idx) => ({
      title: `Result ${idx + 1}`,
      url: target,
      snippet: line.slice(0, 180),
    }));

    return results.length > 0 ? results : 'No readable results found. Try a more specific query.';
  } catch {
    return 'Search failed. Check your connection and try again.';
  }
}
