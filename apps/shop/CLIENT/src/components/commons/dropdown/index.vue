<script setup>
const emit = defineEmits(["input", "chnage"]);

defineProps({
  icon: { type: String, default: null },
  title: { type: String, default: "Dropdown" },
  items: {
    type: Array,
    default: () => [
      {
        title: "English",
        icon: "/assets/images/eng.png",
      },
    ],
  },
});

const isShow = ref(false);

const onSelectItem = (item, evt) => {
  emit("input", item);
  emit("change", item);
  isShow.value = false;
};

const onClickOutside = () => {
  if (true === isShow.value) isShow.value = false;
};
</script>

<template>
  <div
    class="dd ddcommon borderRadiusTp"
    tabindex="0"
    style="width: 130px"
    v-click-outside="onClickOutside"
  >
    <div class="ddTitle borderRadiusTp" @click="isShow = !isShow">
      <span class="divider"></span>
      <span class="ddArrow arrowoff"></span>
      <span class="ddTitleText">
        <img :src="icon" class="fnone" v-if="icon" />
        <span class="ddlabel">{{ title }}</span>
        <span class="description" style="display: none"></span>
      </span>
    </div>
    <div
      v-if="isShow"
      class="ddChild ddchild_ border shadow"
      style="
        z-index: 9999;
        position: absolute;
        visibility: visible;
        height: 108px;
        top: 31.6562px;
      "
    >
      <ul>
        <bdd-item
          v-for="(e, i) in items"
          :key="i"
          :title="e.title"
          :icon="e.icon"
          @click="onSelectItem(e, $event)"
        ></bdd-item>
      </ul>
    </div>
  </div>
</template>