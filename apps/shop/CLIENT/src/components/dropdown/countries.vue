<script setup>
const emit = defineEmits(["input", "change"]);
const countries = [
  { title: "Vietnamess", icon: "/assets/images/eng.png" },
  // { title: "English", icon: "/assets/images/eng.png" },
  // { title: "France", icon: "/assets/images/fn.png" },
  // { title: "United States", icon: "/assets/images/us.png" },
];
const selectedCountry = ref(countries[0]);

const onSelectCountry = (country) => {
  selectedCountry.value = country;
  emit("input", country);
  emit("change", country);
};
</script>

<template>
  <bdd
    :items="countries"
    :icon="selectedCountry.icon"
    :title="selectedCountry.title"
    @change="onSelectCountry"
  />
</template>