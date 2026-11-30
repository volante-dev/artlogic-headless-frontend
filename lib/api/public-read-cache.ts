/** Disable Next's persistent fetch cache without sending no-cache to the API.
 * Node turns cache: 'no-store' into an HTTP cache bypass. The API owns the
 * short-lived anonymous cache and its invalidation on publication.
 */
export const publicReadCache = {cache:'default',next:{revalidate:0}} as const;
