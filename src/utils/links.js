/**
 * Returns target/rel attributes only for external http(s) URLs.
 */
export function getExternalLinkProps(href) {
  if (typeof href === 'string' && /^https?:\/\//i.test(href)) {
    return { target: '_blank', rel: 'noopener noreferrer' };
  }
  return {};
}

/**
 * Returns download attribute only when href points to a real PDF file.
 */
export function getDownloadProps(href) {
  if (
    typeof href === 'string' &&
    href !== '#' &&
    /\.pdf($|\?)/i.test(href)
  ) {
    return { download: true };
  }
  return {};
}
