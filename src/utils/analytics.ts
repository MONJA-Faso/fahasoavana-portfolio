// Événements envoyés à Google Analytics 4 (G-LG3JVD6XPJ).
// Visibles dans GA4 : Rapports > Engagement > Événements.
export function track(event: string, location: string) {
  if (typeof window !== 'undefined' && typeof window.gtag === 'function') {
    window.gtag('event', event, { location });
  }
}
