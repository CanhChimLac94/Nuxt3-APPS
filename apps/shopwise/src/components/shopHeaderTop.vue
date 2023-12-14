<script setup>
const headerList = [
  // {
  //   text: "Compare",
  //   key: "compare",
  //   icon: "ti-control-shuffle",
  //   target: "/compare",
  // },
  // { text: "Wishlist", key: "Wishlist", icon: "ti-heart", target: "/wishlist" },
  { text: "Login", key: "login", icon: "ti-user", target: "/login" },
];
</script>

<template>
  <div class="top-header">
    <div class="container">
      <div class="row align-items-center">
        <div class="col-md-6">
          <div
            class="d-flex align-items-center justify-content-center justify-content-md-start"
          >
            <div class="lng_dropdown me-2">
              <dd-countries />
            </div>
            <div class="me-3">
              <dd-currency />
            </div>
            <ul class="contact_detail text-center text-lg-start">
              <li><i class="ti-mobile"></i><span>123-456-7890</span></li>
            </ul>
          </div>
        </div>
        <div class="col-md-6">
          <div class="text-center text-md-end">
            <ul class="header_list">
              <li v-for="(h, i) in headerList" :key="i">
                <nuxt-link :to="h.target">
                  <i :class="h.icon"></i>
                  <span>{{ h.text }}</span>
                </nuxt-link>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>