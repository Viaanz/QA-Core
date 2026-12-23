/** Turns a site path such as "/panel/" into a URL that also works under a subfolder. */
export const link = (path: string) => import.meta.env.BASE_URL.replace(/\/$/, '') + path;
