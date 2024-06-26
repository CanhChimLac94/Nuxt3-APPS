<script setup>
const logo = ref("/assets/images/logo_light.png");
const slogan = ref(
  "If you are going to use of Lorem Ipsum need to be sure there isn't hidden of text"
);

const socials = ref([
  { to: "#", icon: "ion-social-facebook" },
  { to: "#", icon: "ion-social-twitter" },
  { to: "#", icon: "ion-social-googleplus" },
  { to: "#", icon: "ion-social-youtube-outline" },
  { to: "#", icon: "ion-social-instagram-outline" },
]);

const usefulLinks = ref([
  { to: "#", text: "About Us" },
  { to: "#", text: "FAQ" },
  { to: "#", text: "Location" },
  { to: "#", text: "Affiliates" },
  { to: "#", text: "Contact" },
]);

const categories = ref([
  { to: "#", text: "Men" },
  { to: "#", text: "Woman" },
  { to: "#", text: "Kids" },
  { to: "#", text: "Best Saller" },
  { to: "#", text: "New Arrivals" },
]);

const myAccount = ref([
  { to: "#", text: "My Account" },
  { to: "#", text: "Discount" },
  { to: "#", text: "Returns" },
  { to: "#", text: "Orders History" },
  { to: "#", text: "Order Tracking" },
]);

const payment = ref([
  { to: "#", icon: "/assets/images/visa.png", text: "visa" },
  { to: "#", icon: "/assets/images/discover.png", text: "discover" },
  { to: "#", icon: "/assets/images/master_card.png", text: "master_card" },
  { to: "#", icon: "/assets/images/paypal.png", text: "paypal" },
  {
    to: "#",
    icon: "/assets/images/amarican_express.png",
    text: "amarican_express",
  },
]);

const address = ref("123 Street, Old Trafford, New South London , UK");
const email = ref("info@sitename.com");
const hotline = ref("+ 457 789 789 65");
</script>

<template>
  <footer class="footer_dark">
    <div class="footer_top">
      <div class="container">
        <div class="row">
          <div class="col-lg-3 col-md-6 col-sm-12">
            <div class="widget">
              <div class="footer_logo">
                <a href="#">
                  <img :src="logo" alt="logo" />
                </a>
              </div>
              <p>
                {{ slogan }}
              </p>
            </div>
            <div class="widget">
              <ul class="social_icons social_white">
                <li v-for="(s, i) in socials" :key="i">
                  <a :href="s.to">
                    <i :class="s.icon"></i>
                  </a>
                </li>
              </ul>
            </div>
          </div>
          <div class="col-lg-2 col-md-3 col-sm-6">
            <div class="widget">
              <h6 class="widget_title">Useful Links</h6>
              <ul class="widget_links">
                <li v-for="(ul, i) in usefulLinks" :key="i">
                  <nuxt-link :to="ul.to">{{ ul.text }}</nuxt-link>
                </li>
              </ul>
            </div>
          </div>
          <div class="col-lg-2 col-md-3 col-sm-6">
            <div class="widget">
              <h6 class="widget_title">Category</h6>
              <ul class="widget_links">
                <li v-for="(c, i) in categories" :key="i">
                  <nuxt-link :to="c.to">{{ c.text }}</nuxt-link>
                </li>
              </ul>
            </div>
          </div>
          <div class="col-lg-2 col-md-6 col-sm-6">
            <div class="widget">
              <h6 class="widget_title">My Account</h6>
              <ul class="widget_links">
                <li v-for="(ac, i) in myAccount" :key="i">
                  <nuxt-link :to="ac.to">{{ ac.text }}</nuxt-link>
                </li>
              </ul>
            </div>
          </div>
          <div class="col-lg-3 col-md-4 col-sm-6">
            <div class="widget">
              <h6 class="widget_title">Contact Info</h6>
              <ul class="contact_info contact_info_light">
                <li>
                  <i class="ti-location-pin"></i>
                  <p>{{ address }}</p>
                </li>
                <li>
                  <i class="ti-email"></i>
                  <a :href="email">{{ email }}</a>
                </li>
                <li>
                  <i class="ti-mobile"></i>
                  <p>{{ hotline }}</p>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
    <div class="bottom_footer border-top-tran">
      <div class="container">
        <div class="row">
          <div class="col-md-6">
            <p class="mb-md-0 text-center text-md-start">
              © 2020 All Rights Reserved by Bestwebcreator
            </p>
          </div>
          <div class="col-md-6">
            <ul class="footer_payment text-center text-lg-end">
              <li v-for="(p, i) in payment" :key="i">
                <nuxt-link :to="p.to">
                  <img :src="p.icon" :alt="p.text" />
                </nuxt-link>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  </footer>
</template>

<style lang="scss">
.footer_payment {
  li {
    margin-right: 0.25rem;
    &:last-child {
      margin-right: 0;
    }
  }
}
</style>