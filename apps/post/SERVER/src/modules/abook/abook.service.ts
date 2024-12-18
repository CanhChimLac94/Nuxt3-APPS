import { Injectable } from "@nestjs/common";
const axios = require('axios')
const ytdl = require('ytdl-core')

const DOMAIN_TIKTOK_API = 'https://www.tikwm.com';
const DOMAIN_API = 'https://api.com.net.ai';

const headers = {
  'accept': 'application/json, text/javascript, */*; q=0.01',
  'content-type': 'application/x-www-form-urlencoded; charset=UTF-8',
  'sec-ch-ua': '"Chromium";v="104", "Not A;Brand";v="99", "Google Chrome";v="104"',
  'user-agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/117.0.0.0 Safari/537.36',
  // 'cookie': 'current_language=en; _ga=GA1.1.115940210.1660795490; _gcl_au=1.1.669324151.1660795490; _ga_5370HT04Z3=GS1.1.1660795489.1.1.1660795513.0.0.0',
};

@Injectable()
export class MediaService {

  async ssyoutube(url) {
    const info = await ytdl.getInfo(url);
    const { title } = info.videoDetails;
    const datas = info.formats
      .filter(item =>
        (
          item.hasVideo === true
          && item.hasAudio === true
        )
        || item.hasAudio === true
      )
      .sort((a, b) => a.mimeType < b.mimeType ? 1 : -1)
      .map(item => {
        return {
          ...item,
          title,
          // quality: item.quality,
          titleDetail: `${title} (${item.qualityLabel || 'audio'}).${item.container}`
        }
      });
    return {
      title,
      links: datas
    };
  };

  async sstiktok(url) {
    const res = await axios.post(`${DOMAIN_TIKTOK_API}/api`, {}, {
      headers,
      params: {
        url: url,
        count: 12,
        cursor: 0,
        web: 1,
        hd: 1
      }
    });
    const { data, msg, code } = res.data;
    if (-1 === code || !data) {
      return {
        title: msg,
        msg,
        links: [],
      }
    }
    const { title, wmplay, hdplay, play, size, wm_size, hd_size } = data || {};
    const MB = (_size) => {
      const bit = 10472.14;
      return Math.ceil(_size / bit) / 100;
    }
    const nmSize = MB(size);
    const hdSize = MB(hd_size);
    const wmSize = MB(wm_size);

    return {
      domain: DOMAIN_TIKTOK_API,
      title,
      links: [
        {
          titleDetail: `No Watermark .mp4 (${nmSize}MB)`,
          url: `${DOMAIN_TIKTOK_API}/${play}`,
          size: nmSize
        },
        {
          titleDetail: `No Watermark(HD) .mp4 (${hdSize}MB)`,
          url: `${DOMAIN_TIKTOK_API}/${hdplay}`,
          size: hdSize
        },
        {
          titleDetail: `Watermark .mp4 (${wmSize}MB)`,
          url: `${DOMAIN_TIKTOK_API}/${wmplay}`,
          size: wmSize
        },
      ],
    };
  }

  async ssVideo(url) {
    if (!url) return null;
    const domain = (new URL(url)).hostname
      .replace('www.', '')
      .replace('vt.', '');
    switch (domain) {
      case 'youtube.com':
      case 'youtu.be':
        return this.ssyoutube(url);
      case 'tiktok.com':
      case 'vt.tiktok.com':
        return this.sstiktok(url);
    }
    return [];
  }
}
