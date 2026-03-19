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

async function downloadPdf() {
  const html2pdf = window.html2pdf || null;
  if (!html2pdf) {
    alert('html2pdf library not found!');
    return;
  }

  const element = document.getElementById("containerCV");
  const date = new Date();
  const filename = `profile-TranDung-${date.toISOString().split('T')[0]}.pdf`;

  // Tạm thời chuyển ảnh background thành <img> để html2canvas có thể render
  await prepareBackgroundImages(element);

  const opt = {
    margin:       [12, 10, 12, 10],  // [top, left, bottom, right] in mm
    filename:     filename,
    image:        { type: 'jpeg', quality: 0.95 },
    html2canvas:  {
      scale: 2,
      useCORS: true,
      allowTaint: true,
      letterRendering: true,
      logging: false,
      // Đảm bảo render đúng background-image
      onclone: (clonedDoc) => {
        // Đảm bảo tất cả computed styles được áp dụng
        const allElements = clonedDoc.querySelectorAll('*');
        allElements.forEach(el => {
          const computed = window.getComputedStyle(el);
          if (computed.backgroundImage && computed.backgroundImage !== 'none') {
            el.style.backgroundImage = computed.backgroundImage;
          }
        });
      }
    },
    jsPDF:        { unit: 'mm', format: 'a4', orientation: 'portrait' },
    pagebreak:    {
      // 'css' dùng thuộc tính page-break-before/after/inside từ CSS
      // 'legacy' dùng class html2pdf__page-break
      mode: ['css', 'legacy'],
      before: '.pdf-page-break-before',
      after:  '.pdf-page-break-after',
      avoid:  [
        '.pdf-avoid-break',
        '.cvp-top',
        '.cvp-infor',
        '.ui-namebox',
        '.cvp-box-parent',
        '.box-content',
        '.cv-skills',
        '.partitions',
        '.certificate-contain',
        '.languases-and-office',
        '.skills-and-hobby',
      ]
    }
  };

  try {
    await html2pdf().set(opt).from(element).save();
  } catch (err) {
    console.error('PDF generation error:', err);
  } finally {
    restoreBackgroundImages(element);
  }
}

// Hàm hỗ trợ: chuyển các div dùng background-image thành overlay img để html2canvas render đúng
const _bgBackup = new Map();
async function prepareBackgroundImages(root) {
  const els = root.querySelectorAll('[style*="background-image"], .avatar-user, .cerificate-content');
  for (const el of els) {
    const style = window.getComputedStyle(el);
    const bg = style.backgroundImage;
    if (bg && bg !== 'none') {
      // Lưu lại để khôi phục
      _bgBackup.set(el, {
        bgImage: el.style.backgroundImage,
        bgSize: el.style.backgroundSize,
        bgPos: el.style.backgroundPosition,
        bgRepeat: el.style.backgroundRepeat,
      });
      // Giữ nguyên, html2canvas với allowTaint+useCORS sẽ xử lý
    }
  }
}

function restoreBackgroundImages(_root) {
  _bgBackup.forEach((val, el) => {
    el.style.backgroundImage = val.bgImage;
    el.style.backgroundSize = val.bgSize;
    el.style.backgroundPosition = val.bgPos;
    el.style.backgroundRepeat = val.bgRepeat;
  });
  _bgBackup.clear();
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
