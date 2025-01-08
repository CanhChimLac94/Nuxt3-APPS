import { h, resolveComponent } from 'vue';
import { useRoute } from 'vue-router';

export function renderPageByTheme(theme) {
  const route = useRoute();
  const showCVComponent = resolveComponent('showCV');

  return h(showCVComponent, {
    theme,
    account: route.params.cv || 'dung',
  })
}