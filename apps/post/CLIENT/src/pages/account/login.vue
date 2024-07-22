<template>
  <div class="login-contaner">
    <div class="login-banner">

    </div>
    <div class="login-form">
      <AccountLogin />
    </div>
  </div>
</template>

<script setup lang="ts">
import AccountLogin from '../../components/account.login.vue';

definePageMeta({
  layout: false
})

const {
  status,
  data,
  lastRefreshedAt,
  token,
  getSession,
  signUp,
  signIn,
  signOut
} = useAuth();

onMounted(() => {
  console.log('data: ', {data, signIn});
  
});

</script>

<style scoped lang="scss">
.login-contaner {
  padding: 0.5rem;
  display: flex;

}
</style>
