import { useEffect } from 'react';

/**
 * Garante que a tag <meta name="robots" content="noindex, nofollow">
 * esteja ativa no head do documento enquanto a rota administrativa estiver montada.
 */
export function useNoIndex() {
  useEffect(() => {
    let meta = document.querySelector('meta[name="robots"]') as HTMLMetaElement | null;
    let created = false;

    if (!meta) {
      meta = document.createElement('meta');
      meta.name = 'robots';
      document.head.appendChild(meta);
      created = true;
    }

    const previousContent = meta.content;
    meta.content = 'noindex, nofollow';

    return () => {
      if (created) {
        meta?.remove();
      } else {
        meta?.setAttribute('content', previousContent || '');
      }
    };
  }, []);
}
