import type { HighlighterCore, ThemedToken } from 'shiki/core';

export type SupportedCodeLang = 'tsx' | 'typescript' | 'vue' | 'svelte';

export interface HighlightedCodeSpan {
  content: string;
  color?: string;
  fontStyle?: number;
}

const THEME_NAME = 'github-dark-default';
const tokenCache = new Map<string, HighlightedCodeSpan[][]>();
let highlighterPromise: Promise<HighlighterCore> | null = null;
let loadedHighlighter: HighlighterCore | null = null;

export function inferCodeLangFromFilename(filename: string): SupportedCodeLang {
  const lower = filename.toLowerCase();
  if (lower.endsWith('.vue')) return 'vue';
  if (lower.endsWith('.svelte')) return 'svelte';
  if (lower.endsWith('.tsx')) return 'tsx';
  return 'typescript';
}

function getOrLoadHighlighter(): Promise<HighlighterCore> {
  if (!highlighterPromise) {
    highlighterPromise = Promise.all([
      import('shiki/core'),
      import('shiki/engine/javascript'),
      import('@shikijs/themes/github-dark-default'),
      import('@shikijs/langs/tsx'),
      import('@shikijs/langs/typescript'),
      import('@shikijs/langs/vue'),
      import('@shikijs/langs/svelte')
    ]).then(
      async ([
        { createHighlighterCore },
        { createJavaScriptRegexEngine },
        themeMod,
        langTsx,
        langTs,
        langVue,
        langSvelte
      ]) => {
        const instance = await createHighlighterCore({
          themes: [themeMod.default],
          langs: [
            langTsx.default,
            langTs.default,
            langVue.default,
            langSvelte.default
          ],
          engine: createJavaScriptRegexEngine({ forgiving: true })
        });
        loadedHighlighter = instance;
        return instance;
      }
    );
  }
  return highlighterPromise;
}

function mapTokens(rawLines: ThemedToken[][]): HighlightedCodeSpan[][] {
  return rawLines.map(line =>
    line.map(tok => ({
      content: tok.content,
      color: tok.color,
      fontStyle: tok.fontStyle
    }))
  );
}

export function getCachedHighlightedLines(
  code: string,
  lang: SupportedCodeLang
): HighlightedCodeSpan[][] | null {
  const cacheKey = `${lang}:${code}`;
  const existing = tokenCache.get(cacheKey);
  if (existing) return existing;

  if (loadedHighlighter) {
    const result = loadedHighlighter.codeToTokens(code, {
      lang,
      theme: THEME_NAME
    });
    const mapped = mapTokens(result.tokens);
    tokenCache.set(cacheKey, mapped);
    return mapped;
  }

  return null;
}

export async function highlightCodeLines(
  code: string,
  lang: SupportedCodeLang
): Promise<HighlightedCodeSpan[][]> {
  const sync = getCachedHighlightedLines(code, lang);
  if (sync) return sync;

  const cacheKey = `${lang}:${code}`;
  const highlighter = await getOrLoadHighlighter();
  const result = highlighter.codeToTokens(code, {
    lang,
    theme: THEME_NAME
  });
  const mapped = mapTokens(result.tokens);
  tokenCache.set(cacheKey, mapped);
  return mapped;
}
