<template>
  <div class="container">
    <div class="row">
      <button class="btn btn-print pointer" @click="print()">Print</button>
      <!-- <button class="btn btn-print pointer" @click="downloadPdf()">Download PDF</button> -->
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
// import * as htmlToImage from 'html-to-image';
// import { toPng, toJpeg, toBlob, toPixelData, toSvg } from 'html-to-image';
import { toSvg, toBlob } from "html-to-image";
import { jsPDF } from "jspdf";

const contentProfile = ref(); // computed(() => document.getElementById('containerCV'))

onMounted(() => {
  contentProfile.value = document.getElementById("containerCV");
});

const download = (dataUrl, fileName) => {
  const link = document.createElement("a");
  link.download = fileName;
  link.href = dataUrl;
  link.click();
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

const downloadPdf = async () => {
  const doc = new jsPDF();
  const image = await getPrintContent();
  image.addEventListener("load", () => {
    // console.log('images: ', image);
    // `<image src="${image.src}" />`
    doc.html(document.getElementById("containerCV"), {
      callback: (pdf) => {
        doc.save("profile.pdf");
      },
    });
  });
};

const print = async () => {
  const img = await getPrintContent();
  PrintElem(img);
};
</script>
