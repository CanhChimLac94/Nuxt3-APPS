<template>
  <div class="cvp-box-parent">
    <span class="icon-cv-7 change-color">
      <i class="fas" :class="icon"></i>
    </span>
    <h3 v-if="title">
      <span class="box-title change-color" v-html="title"></span>
    </h3>
    <slot>
      <template v-if="content">
        <template v-if="contentObj === false">
          <div class="box-content">
            <themeCV1CheckList :list="content" />
          </div>
        </template>
        <template v-else>
          <div class="box-content pdf-avoid-break" v-for="(c, i) in content" :key="i">
            <div class="line-bottom" v-if="i > 0"></div>

            <template v-for="(p, k) in c">
              <div v-if="typeof p === 'object'">
                <h4>{{ k }}:</h4>
                <themeCV1CheckList :list="p" />
              </div>
              <p v-else><b>{{ k }}:</b> <i v-html="p"></i></p>
            </template>

          </div>
        </template>
      </template>
    </slot>
    <div class="line-bottom change-bg-color"></div>
  </div>
</template>

<script setup lang="ts">

const prop = defineProps({
  icon: 'fa-shapes',
  title: '',
  contentObj: {
    type: Boolean,
    default() { return false }
  },
  content: {
    type: Object,
    default() { return null }
  }

});
</script>

<style lang="scss" scoped>
.box-content {
  p b, p i {
    text-transform: capitalize;
  }
}
</style>
