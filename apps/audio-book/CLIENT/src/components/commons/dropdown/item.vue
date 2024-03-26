<script setup>
defineProps({
  title: { type: String, default: "" },
  icon: { type: String, default: null },
});
</script>
<template>
  <li class="enabled _msddli_" :title="title">
    <slot name="icon">
      <img :src="icon" class="fnone" v-if="icon" />
    </slot>
    <slot name="title">
      <span class="ddlabel">{{ title }}</span>
    </slot>
    <div class="clear"></div>
  </li>
</template>