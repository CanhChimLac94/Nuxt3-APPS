<template>
  <div>
    <!-- LOADER -->
    <slot name="loader">
      <b-loader :show="showLoader" />
    </slot>
    <!-- END LOADER -->
    <!-- Home Popup Section -->
      <PopupSubscribe />
    <!-- End Screen Load Popup Section -->

    <!-- START HEADER -->
    <shop-header />
    <!-- END HEADER -->

    <!-- START SECTION BANNER -->
    <!-- <shop-banner /> -->
    <!-- END SECTION BANNER -->

    <!-- END MAIN CONTENT -->
    <div class="main_content">
      <slot>
        <slot name="content"></slot>
      </slot>
    </div>
    <!-- END MAIN CONTENT -->

    <!-- START FOOTER -->
    <shop-footer />
    <!-- END FOOTER -->
  </div>
</template>
<script  setup >
import { ref } from "vue";

const showLoader = ref(true);

onMounted(() => {
  setTimeout(() => {
    showLoader.value = false;
  }, 700);

  // init();
});
</script>