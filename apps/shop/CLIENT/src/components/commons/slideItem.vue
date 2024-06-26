<template>
  <div class="single_banner">
    <img :src="img" alt="shop_banner_img1" />
    <div class="single_banner_info">
      <h3 class="single_bn_title" v-text="title"></h3>
      <h5 class="single_bn_title1" v-text="subTitle"></h5>
      <a :href="target.href" class="single_bn_link" v-text="target.text"></a>
    </div>
  </div>
</template>

<script setup lang="ts" >

const props = defineProps({
  title: {type: String, default: 'New Collection'},
  subTitle: { type: String, default: "Sale off" },
  img: { type: String, default: `/assets/images/shop_banner_img1.jpg` },
  target: {
    type: Object,
    default() {
      return {
        href: '#',
        text: '#',
        title: '#',
      };
    },
  },
});

// const { title } = props;
</script>
