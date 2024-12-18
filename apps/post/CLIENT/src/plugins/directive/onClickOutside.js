export const clickOutside = {
  mounted(el, binding, vnode) {
    el.clickOutsideEvent = (evt) => {
      if (!(el == evt.target || el.contains(evt.target))) {
        binding.value(evt, el);
      }
    };
    document.addEventListener("click", el.clickOutsideEvent);
  },
  unmounted(el) {
    document.removeEventListener("click", el.clickOutsideEvent);
  }
};

export default clickOutside;