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
<script lang="js" setup >
import { ref } from "vue";
import { SHOP_WISE_HEAD } from "~/const/config";

const showLoader = ref(true);

useHead(SHOP_WISE_HEAD);

onMounted(() => {
  setTimeout(() => {
    showLoader.value = false;
  }, 700);

  // init();
});

</script>