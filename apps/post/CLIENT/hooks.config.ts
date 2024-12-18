import type { NuxtPage } from 'nuxt/schema'

/**
 * auto setting middleware and layout for admin pages
 * @param pages 
 */
const setAdminPageMeta = (page: NuxtPage) => {
  if (page.path.startsWith('/admin')) {
    page.meta = {
      ...page.meta || {},
      middleware: ['admin-middleware'],
      layout: 'admin-layout',
    }

    if (page.children && page.children.length > 0) {
      page.children.forEach(cpage => setAdminPageMeta(cpage));
    }
  }
}

const hooks = {
  'pages:extend'(pages) {
    for (const page of pages) {
      setAdminPageMeta(page);
    }
  }
}

export default hooks;
