import marketplaces from './book-marketplaces.json'

export type BookFormat = 'kindle' | 'paperback'

export interface BookStoreLink {
  key: string
  country: string
  url: string
  format: BookFormat
  /** e.g. "amazon.co.uk", shown under the country so the visitor sees which store opens */
  domain: string
}

function domainOf(url: string): string {
  return new URL(url).hostname.replace(/^www\./, '')
}

/**
 * One link per store, in the order of the data file.
 *
 * Rule (Mark, 2026-12-02: "This must be an error. We must be linking to the
 * wrong one!" and "If that is the case, we should default to the Paperback."):
 * use the store's paperback link whenever the data holds one for that store;
 * fall back to the Kindle link only where the paperback is null (Brazil,
 * India, Mexico). `format` follows the link actually chosen, so the click
 * counter and GA4 report the true edition.
 */
export const bookStores: BookStoreLink[] = marketplaces.stores.map((s) => {
  const kindle = s.kindle as string | null
  const paperback = s.paperback as string | null
  const usePaperback = !!paperback
  const url = (usePaperback ? paperback : kindle) as string
  return {
    key: s.key,
    country: s.country,
    url,
    format: usePaperback ? 'paperback' : 'kindle',
    domain: domainOf(url),
  }
})

export const bookInfo = marketplaces.book
