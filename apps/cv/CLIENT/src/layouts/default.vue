<template>
  <div class="container">
    <div class="row justify-content-end p-3">
      <!-- <button class="btn btn-print pointer mr-1" @click="print()">
        Print
      </button> -->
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
// import { reactive, computed } from "vue";
// import { toSvg, toBlob } from "html-to-image";

function downloadPdf() {
  const html2pdf = window.html2pdf || null;
  if (!html2pdf) {
    return;
  }
  const element = document.getElementById("containerCV");
  const date = new Date();
  html2pdf().set({
    margin: [10, 10, 0, 10],
    filename: `profile-${'TranDung'}-${date.toISOString().split('T')[0]}.pdf`,
    jsPDF: { unit: 'pt', format: 'a4', orientation: 'portrait' },
    pagebreak: { mode: 'avoid-all' },
    image: { type: 'jpeg', quality: 0.89 },
    html2canvas: { dpi: 192, scale: 2, letterRendering: true },
  }).from(element)
    .toPdf()
    .get('pdf')
    .save();
}

// print page as window.print()
const print = async () => {
  const img = await getPrintContent();
  PrintElem(img);
};

// const getPrintContent = async () => {
//   const img = new Image();
//   img.src = await toSvg(document.getElementById("containerCV")).then(
//     (dataUrl) => dataUrl
//   );
//   return img;
// };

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
