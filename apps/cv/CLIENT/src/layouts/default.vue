<template>
  <div class="container">
    <div class="row">
      <button class="btn btn-print pointer" @click="downloadPdf()">
        Download PDF
      </button>
      <v-btn>
        Download PDF
      </v-btn>
    </div>
    <div id="containerCV" class="row">
      <slot>
        <slot name="content"></slot>
      </slot>
    </div>
  </div>
</template>
<script setup>
import { reactive, computed } from "vue";

function downloadPdf() {
  const html2pdf = window.html2pdf || null;
  if (!html2pdf) {
    return;
  }
  const element = document.getElementById("containerCV");
  const date = new Date();
  html2pdf().set({
    filename: `profile-${'TranDung'}-${date.toISOString().split('T')[0]}.pdf`
  }).from(element).toPdf().save();
}

</script>
