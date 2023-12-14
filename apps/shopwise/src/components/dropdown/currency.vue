<script setup>
const emit = defineEmits(["input", "change"]);
const countries = [
  { title: "VND" },
  // { title: "USD" },
  // { title: "EUR" },
  // { title: "GBR" },
];
const selectedCurrency = ref(countries[0]);

const onSelectCurrency = (currency) => {
  selectedCurrency.value = currency;
  emit("input", currency);
  emit("change", currency);
};
</script>

<template>
  <bdd
    :items="countries"
    :icon="selectedCurrency.icon"
    :title="selectedCurrency.title"
    @change="onSelectCurrency"
  />
</template>