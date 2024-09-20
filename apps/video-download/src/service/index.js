import $ from 'axios'

const DOMAIN = 'https://trandung.ddnsfree.com/media'

function downloadFile(url, fileName) {
  // const header = { mode: "no-cors", referrerPolicy: "no-referrer" };
  const header = null;
  fetch(url, header)
    .then((response) => {
      // console.log("FETCH RES: ", response);
      const reader = response.body.getReader();
      return new ReadableStream({
        start(controller) {
          return pump();
          function pump() {
            return reader.read().then(({ done, value }) => {
              // When no more data needs to be consumed, close the stream
              if (done) {
                controller.close();
                return;
              }
              // Enqueue the next data chunk into our target stream
              controller.enqueue(value);
              return pump();
            });
          }
        },
      });
    })
    .then((stream) => new Response(stream))
    .then((res) => res.blob())
    .then((res) => {
      const aElement = document.createElement("a");
      aElement.setAttribute("download", fileName);
      const href = URL.createObjectURL(res);
      aElement.href = href;
      aElement.setAttribute("target", "_blank");
      aElement.click();
      URL.revokeObjectURL(href);
    });
}

const getLinkDownload = async (channel, videoLink) => {
  return $.post(`${DOMAIN}/getLinkVideo`, {
    url: videoLink,
    channel,
  })
}

function downloadItem(url, label) {
  // console.log({ url })
  $.get(url, { responseType: 'blob' })
    .then((response) => {
      const blob = new Blob([response.data], { type: 'application/pdf' })
      const link = document.createElement('a')
      link.href = URL.createObjectURL(blob)
      link.download = label
      link.click()
      URL.revokeObjectURL(link.href)
    })
    .catch((err) => {
      console.log(err)
    })
}

const saveYtb = (url, fileName) => {
  // return window.location.href = url;
  // return downloadFile(url, fileName);

  const link = document.createElement('a')
  link.href = url;
  link.setAttribute('download', fileName);
  link.setAttribute('target', '__brank');
  link.click()
  link = undefined;
}

const saveTiktok = (url, fileName) => {
  downloadFile(url, `${fileName}.mp4`)
}

const downloadLink = async (videoLink, url, filename) => {
  const domain = (new URL(videoLink)).hostname
    .replace('www.', '')
    .replace('vt.', '');
  // console.log({
  //   videoLink, domain
  // });
  switch (domain) {
    case 'youtube.com':
    case 'youtu.be':
      saveYtb(url, filename);
      break;
    case 'tiktok.com':
    case 'vt.tiktok.com':
    default:
      saveTiktok(url, filename)
      break;
  }
}

// const runTest = () => {
//   downloadFile('https://www.tikwm.com//video/media/hdplay/7307214091293314306.mp4', "tesst.mp4")
// }

export default {
  getLinkDownload,
  downloadItem,
  downloadLink,
}
