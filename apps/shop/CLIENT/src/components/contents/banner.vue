<template>
  <div class="section pb_20">
    <div class="container">
      <div class="row">
        <div class="col-md-6" v-for="(item, index) in items" :key="index">
          <b-slide-item
            :title="item.title"
            :sub-title="item.subTitle"
            :img="item.img"
            :target="item.target"
          ></b-slide-item>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
// const items = ;

interface Item {
  title: String;
  subTitle: String;
  img: String;
  target: Object;
}

interface Prop {
  items: Array<Item>;
}

const props = withDefaults(defineProps<Prop>(), {
  items: () => [
    {
      title: "New Collection",
      subTitle: "Super Sale",
      img: "/assets/images/shop_banner_img1.jpg",
      target: {
        href: "shop-left-sidebar.html",
        text: "Shop Now",
      },
    },
    {
      title: "New Season",
      subTitle: "Sale 40% Off",
      img: "/assets/images/shop_banner_img2.jpg",
      target: {
        href: "shop-left-sidebar.html",
        text: "Shop Now",
      },
    },
  ],
});

</script>
