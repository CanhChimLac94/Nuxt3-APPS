<template>
  <div class="login-form-container" @keyup.enter="submitLogin" :class="_class">
    <h3 class="login-title">Login</h3>
    <div class="account-contain contents">
      <input type="text" v-model="acc" placeholder="username / email">
    </div>
    <div class="account-contain contents">
      <input type="password" v-model="pass" placeholder="password">
    </div>
    <div class="account-contain contents">
      <button class="btn btn-submit" @click="submitLogin">Submit</button>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue';

const props = defineProps({
  size: { type: String, default: () => 'full' },
  class: { type: String, default: () => '' },
})

const acc = ref('');
const pass = ref('');

const store = useStore();
const storeState = storeToRefs(store);
const { callbackUrl } = storeState;

const authStore = useAuthStore();

const _class = computed(() => `${props.size} ${props.class}`)

const submitLogin = async () => {
  const result = authStore.signIn({
    account: acc.value,
    password: pass.value
  }, { callbackUrl: callbackUrl.value });
}

onMounted(async () => {
  const { isAuthenticated } = await authStore.getStatus();
  if (true === isAuthenticated) {
    navigateTo(callbackUrl.value);
  }
});

</script>

<style scoped lang="scss">
.login-form-container {
  &.full {
    width: 100%;
  }

  &.lg {
    width: 80%;
  }

  &.md {
    width: 50%;
  }

  &.sm {
    width: 30%;
  }

  .login-title {
    text-align: center;
  }

  .contents {
    padding: 0.5rem;

    input {
      box-shadow: rgba(0, 0, 0, 0.16) 0px 1px 4px, rgb(51, 51, 51) 0px 0px 0px 3px;
      padding: .25rem;
      border-radius: .125rem;
      width: 100%;

      &:focus-visible {
        outline: unset;
        outline-offset: unset;
      }

      &:-internal-autofill-selected {
        background-color: unset;
      }
    }

    .btn {
      width: 100%;
      padding: .375rem .75rem;
      box-shadow: 0 10px 20px rgba(0, 0, 0, 0.19), 0 6px 6px rgba(0, 0, 0, 0.23);
      border-radius: .25rem;
    }

    .btn-submit {
      text-align: center;
      color: #fff;
      background-color: #007bff;
      border-color: #007bff;
    }
  }
}
</style>
