<template>
  <div class="container">
    <div class="row justify-content-end pt-2">
      <button class="btn btn-print pointer mr-1" @click="print()">
        Print
      </button>
      <button class="btn btn-print pointer" @click="downloadPdf()">
        Download PDF
      </button>
      <!-- <div class="col ">
      </div>
      <div class="col">
      </div> -->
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
import { toSvg, toBlob } from "html-to-image";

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

// print page as window.print()
const print = async () => {
  const img = await getPrintContent();
  PrintElem(img);
};

const getPrintContent = async () => {
  const img = new Image();
  img.src = await toSvg(document.getElementById("containerCV")).then(
    (dataUrl) => dataUrl
  );
  return img;
};

function PrintElem(image) {
  const mywindow = window.open("", "PRINT", "height=600,width=800");
  mywindow.document.body.append(image);
  mywindow.document.close(); // necessary for IE >= 10
  mywindow.focus(); // necessary for IE >= 10*/
  mywindow.onafterprint = () => {
    mywindow.close();
  };
  image.addEventListener("load", async () => {
    await mywindow.print();
  });
  return true;
}

</script>
