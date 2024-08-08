<template>
  <div class="login-wrapper">
    <div class="login-card" :style="bannerLogin">
      <div class="login-form">
        <AccountLogin size="md" />
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import AccountLogin from '../../components/account.login.vue';

definePageMeta({
  layout: false
})

const backgroundImage = 'http://trandung.ddnsfree.com/sites/wui/images/login-s6-img-dark.svg';

const bannerLogin = ref({
  "background-image": `url('${backgroundImage}')`
})

onMounted(() => {
  // console.log('data: ', {data, signIn});
});

</script>

<style scoped lang="scss">
.login-wrapper {
  height: 100vh;
  display: flex;
  justify-content: center;
  align-items: center;

  .login-card {
    display: flex;
    min-height: 370px;
    height: 50%;
    width: 50%;
    border-radius: 1rem;
    background-color: #252525;

    background-position: center;
    background-origin: revert;
    background-repeat: no-repeat;
    background-size: contain;
    background-position: right;

    .login-form {
      display: flex;
      align-items: center;
      justify-content: left;
      width: 100%;
      padding: 0 0 0 2rem;
    }

  }
}
</style>
