// Linh Tinh
// Những Functions dùng trong Âm Lịch
import cdata from "./data/index.js";
import amLich from "./lunarUnit.js";
import canChi from "./canChi.js";
import napam from "./napAm.js";
import hungNhat from "./hungNhat.js";
import catNhat from "./catNhat.js";
// import I_CAT_NHAT from '../const/catNhat';

const {
  I_CAT_NHAT,
  I_HUNG_NHAT,
  I_12_TRUC,
  I_BANHTO_CAN,
  I_BANHTO_CHI,
  I_CAT_THOI,
  I_HUNG_THOI,
  CAN,
  CHI,
  CHI_GIO,
  HANH,
  TIET,
  TUAN,
  GIO_HD,
  CHI_HANH,
  CAN_HANH,
  NAP_AM_5_HANH,
  TRUC12,
  TINH28,
  C_H,
} = cdata;

const {
  LunarDate,
  ThoiCan,
  ThienCan,
  DiaChi,
  canVi,
  chiVi,
  TietKhi,
  monthDays,
  TrucKien,
  Tinh28Tu,
  leapMonth,
  layTiet,
  khiHau,
  tietHau,
  ngayKhoiTiet,
  lay4Thoi,
} = amLich;

const {
  so5Hanh,
  so5CanChi,
  hanhKhi,
  layHanh,
  soCan,
  soCanVi,
  canKhac,
  sochi,
  soChiVi,
  soCanChi,
  soCanChiVi,
  xetKhi,
  bietSo,
  canHop,
  canHoa,
  canViHoa,
  canPha,
  canViPha,
  canPhaCan,
  canViPhaCan,
  chiHoa,
  chiViHoa,
  tuongXung,
  xungChiVi,
  chiXung,
  chiViXung,
  chi6Hinh,
  chiLucHinh,
  chi3Hinh,
  chiVi3Hinh,
  chiViTuHinh,
  chiTamHinh,
  chiViTamHinh,
  laVoLeHinh,
  laTriTheHinh,
  laVoAnHinh,
  chi6Hai,
  chiHai,
  chiViHai,
  chiPha,
  chiPha2,
  chi4Tuyet,
  chiVi4Tuyet,
  chiTuyet,
  chiViTuyet,
  chiTamHop,
  chiViTamHop,
  chi3Hop,
  chi3HopCat,
  chi3HopHoa,
  chi3HopLuan,
  chi3HopVi,
  chiLucHop,
  chi6Hop,
  chiHop,
  chiViHop,
  chiDucHop,
  tuKiemHop,
  phanNgam,
  chiTamHopKy,
  diaDoi,
  tueTinh,
  khongVong,
  gioKhongVong,
} = canChi;

const {
  napAmVi,
  napAmCanChi,
  layNapAmVi,
  napAm,
  napAmNghia,
  napAmNghiaVi,
  napAmHanh,
  hanhVi,
  chanh5Hanh,
  soNapAm,
  napAmKiTuoi,
  napAmMocHop,
  napAmMocTho,
  napAmThuyHoa,
  napAmThuyHop,
  napAmThoThuy,
  napAmThoHop,
  napAmHoaKim,
  napAmHoaHop,
  napAmKimMoc,
  napAmKimHop,
  napAmHop,
  napAmHopCC,
  napAmCanXung,
  napAmHanhKhac,
} = napam;

const {
  xungTuoi,
  tamBatPhan,
  tamHinh,
  tamNuong,
  tamTang,
  taiSatPhiMa,
  tieuHao,
  tieuHongSa,
  tieuKhongVong,
  tuongPha,
  tuTuyet,
  lucHinh,
  lucHai,
  thuHungThan,
} = hungNhat;

const { thuCatThan } = catNhat;
// // Ngày Lễ mừng Dương Lịch
// const solarFest = ["0101*Tết Tây", "1225*Lễ Giáng Sinh"];
// // Ngày Lễ mừng Âm Lịch
// const lunarFest = ["0101*Tết Nguyên Đán", "0505 Tết Đoan Ngọ", "1508 Tết Trung Thu"];

// Lấy Âm Lịch
export const AmLich = (dd, mm, yy) => {
  let oLunar = LunarDate(dd, mm, yy);
  let t = TietKhi(yy, (mm - 1) * 2);
  let oTiet = LunarDate(t, mm, yy); // Tiết lệnh
  let tue = oLunar.year; // năm âm lịch theo tiết
  let tiet = mm - 1;
  if (tiet === 0) {
    tiet = 12;
    if (tue === yy) tue--;
  }
  if (oLunar.dd < oTiet.dd) {
    if (tiet <= 12) {
      tiet--;
      if (tiet === 0) {
        tiet = 12;
        if (tue === yy) tue--;
      }
    }
    t = TietKhi(tue, tiet * 2);
    oTiet = LunarDate(t, tiet + 1, tue);
  }
  if (tiet === 1 && tue < yy) tue = yy;

  return {
    tue,
    tiet,
    t, // Ngày DL tiết bắt đầu
    sYear: yy,
    sMonth: mm,
    sDay: dd,
    day: oLunar.day,
    month: oLunar.month,
    year: oLunar.year,
    isLeap: oLunar.isLeap,
    days: oLunar.dd,
    months: oLunar.mm,
    years: oLunar.yy,
    tn: oLunar.dd - oTiet.dd + 1,
    full: monthDays(oLunar.year, oLunar.month) === 30, // Tháng đủ (1) hoặc thiếu (0)
  };
};

export const AmLichFull = (d, m, y) => {
  const dl = new Date(`${y}/${m}/${d}`);
  const lunar = AmLich(d, m, y);
  const gioXH = gioXuatHanh(lunar);
  const catThan = LayCatThan(lunar);
  const hungThan = LayHungThan(lunar);
  const viecLam = LayCacViecNenLam(catThan, hungThan, lunar);

  const lunarFull = {
    ...lunar,
    thuTrongTuan: TUAN[dl.getDay()],
    tenNgay: NameOfDate(lunar),
    tenThang: NameOfMonth(lunar),
    tenNam: NameOfYear(lunar),
    tietKhi: NameOfTietKhi(lunar),
    gioHoangDao: LayGioHoangDao(lunar),
    nguHanh: LayNguHanh(lunar),
    gioXuatHanh: gioXH,
    catThan, // cát thần
    hungThan, // hung thần
    viecLam,
    ...viecLam,
  };
  // console.log(lunarFull.viecLam);
  return lunarFull;
};

// Lấy Can Chi
export function CanChi(num) {
  return `${CAN[num % 10]} ${CHI[num % 12]}`;
}

export function CanChiNapAm(canchi) {
  let cc = `${canchi || ""}`;
  let C = cc.split(/ /);
  return napAm(canVi(C[0]), chiVi(C[1]));
}

export const NameOfMonth = (lunar) => {
  const nMonth = lunar.sDay >= lunar.t ? 12 : 11;
  const name = CanChi((lunar.sYear - 1900) * 12 + lunar.sMonth + nMonth);
  return name;
};

export const NameOfDate = (lunar) => {
  return CanChi(lunar.days);
};

export const NameOfYear = (lunar) => {
  return CanChi(lunar.year - 1900 + 36);
};

export const NameOfTietKhi = (lunar) => {
  let itiet = lunar.sMonth - 1;
  let tiet = TietKhi(lunar.sYear, (lunar.sMonth - 1) * 2);
  let khi = TietKhi(lunar.sYear, lunar.sMonth * 2 - 1);
  if (lunar.sDay >= tiet && lunar.sDay < khi) {
    return TIET[itiet * 2];
  } else {
    return TIET[itiet * 2 + 1];
  }
};

export const LayGioHoangDao = (lunar) => {
  const chiOfDay = lunar.days % 12;
  const gioHD = GIO_HD[chiOfDay % 6]; // same values for Ty' (1) and Ngo. (6), for Suu and Mui etc.
  const res = [];
  for (let i = 0; i < 12; i++) {
    if (gioHD.charAt(i) === "1") {
      let name = CHI[i];
      // let h = " (" + (i * 2 + 23) % 24 + "h-" + (i * 2 + 1) % 24 + "h)";
      let h = `(${(i * 2 + 23) % 24}h-${(i * 2 + 1) % 24}h)`;
      res.push({
        name,
        hour: h,
      });
    }
  }
  return res;
};

/**
 * Lấy ngũ hành, tốt xâu xét chung
 * @param {âm Lịch} lunar
 * @returns
 */
export const LayNguHanh = (lunar) => {
  const can = canVi(ThienCan(lunar.days));
  const chi = chiVi(DiaChi(lunar.days));
  const na = napAmVi(can, chi);
  const iTruc = TrucKien(1, lunar.sMonth, lunar.sYear);
  const iTinh = Tinh28Tu(lunar.sYear, lunar.sMonth);

  let i;
  let cc = soCanChiVi(can, chi);
  let txtCatHung = `Ngày ${NameOfDate(lunar)}`;
  switch (cc) {
    case 0:
      txtCatHung += "lỗi kỹ thuật!";
      break;
    case 1:
      txtCatHung +=
        ", tức Can Chi tương đồng (" + CHI_HANH[chi] + "), là ngày cát.";
      break;
    case 2:
      txtCatHung +=
        ", tức Can sinh Chi (" +
        CAN_HANH[can] +
        ", " +
        CHI_HANH[chi] +
        " ), là ngày cát (bảo nhật).";
      break;
    case 3:
      txtCatHung +=
        ", tức Chi sinh Can (" +
        CHI_HANH[chi] +
        ", " +
        CAN_HANH[can] +
        " ), là ngày cát (nghĩa mật).";
      break;
    case 4:
      txtCatHung +=
        ", tức Can khắc Chi (" +
        CAN_HANH[can] +
        ", " +
        CHI_HANH[chi] +
        " ), là ngày cát trung bình (chế nhật).";
      break;
    case 5:
      txtCatHung +=
        ", tức Chi khắc Can (" +
        CHI_HANH[chi] +
        ", " +
        CAN_HANH[can] +
        " ), là ngày hung (phạt nhật).";
      break;
  }
  // tinh nap am
  let kt = napAmKiTuoi(na);
  let kytuoi = "";
  for (i = 0; i < kt.length; i++) {
    cc = napAmCanChi(kt[i], CAN[can]);
    // kytuoi += CAN[cc[0]] + " " + CHI[cc[1]];
    let txt = i + 1 === kt.length ? "" : ", ";
    kytuoi = `${kytuoi}${CAN[cc[0]]} ${CHI[cc[1]]}${txt}`;
  }
  // tinh ngu hanh
  let HK = napAmHanhKhac(can, chi);
  let txtNguhanh = `Ngày thuộc hành ${HANH[HK[0]]} khắc hành ${
    HANH[HK[1]]
  }, đặc biệt tuổi:`;
  kt = napAmHop(na);
  for (i = 0; i < kt.length; i++) {
    cc = napAmCanChi(kt[i], CAN[can]);
    txtNguhanh = `${txtNguhanh} ${CAN[cc[0]]} ${CHI[cc[1]]} ${
      i + 1 === kt.length ? " " : ", "
    }`;
  }
  if (i === 1)
    txtNguhanh = `${txtNguhanh} nhờ ${HANH[HK[0]]} khắc mà được lợi.`;
  else
    txtNguhanh = `${txtNguhanh} thuộc hành ${HANH[HK[1]]} không sợ ${
      HANH[HK[0]]
    }`;
  // tinh hop tuoi
  const h3 = chi3HopVi(chi);
  const txtHop = `Ngày ${CHI[chi]} lục hợp ${CHI[chiViHop(chi)]}, tam hợp ${
    CHI[h3[0]]
  } và ${CHI[h3[1]]} thành ${HANH[h3[2]]} cục`;
  // tinh khac tuoi
  const hinh3 = tamHinh(lunar.days);
  const hinh6 = lucHinh(lunar.days);
  const pha = tuongPha(lunar.days);
  let txtKhac = `xung ${xungTuoi(lunar.days)},`;
  if (hinh3 != -1) txtKhac = `${txtKhac} hình ${CHI[hinh3]},`;
  if (hinh6 != -1 && hinh3 != hinh6) txtKhac = `${txtKhac} hình ${CHI[hinh6]},`;
  txtKhac = `${txtKhac} hại ${lucHai(lunar.days)},`;
  if (pha != -1) txtKhac = `${txtKhac} phá ${CHI[pha]},`;
  txtKhac = `${txtKhac} tuyệt ${tuTuyet(lunar.days)},`;
  // tinh truc tu
  i = lunar.sDay - 1;
  const txtTructu = `Ngày có trực ${TRUC12[iTruc[i]]} và Sao ${
    TINH28[iTinh[i]]
  } (${C_H[iTinh[i]] ? "cát" : "hung"}) trong bộ Nhị Thập Bát Tú`;

  return {
    catHung: {
      name: "Cát Hung",
      text: txtCatHung, // cát hung
    },
    napAm: {
      name: "Nạp Âm",
      text: `${NAP_AM_5_HANH[na]} Kỵ tuổi ${kytuoi}`, // nạp âm
    },
    nguHanh: {
      name: "Ngũ Hành",
      text: txtNguhanh, // ngũ hành
    },
    hop: {
      name: "Hợp",
      text: txtHop, // hợp
    },
    khac: {
      name: "Khắc",
      text: txtKhac, // khắc
    },
    trucTu: {
      name: "Trực Tú",
      text: txtTructu, // trực tú
    },
  };
};

/**
 * Lấy cát thần
 */
export const LayCatThan = (lunar) => {
  const iTruc = TrucKien(1, lunar.sMonth, lunar.sYear);
  return thuCatThan(lunar, iTruc[lunar.sDay - 1]);
};

export const LayHungThan = (lunar) => {
  const iTruc = TrucKien(1, lunar.sMonth, lunar.sYear);
  return thuHungThan(lunar, iTruc[lunar.sDay - 1]);
};

/**
 * Lấy nghi (nên làm)
 * @param {} lunar
 */
export const LayCacViecNenLam = (catThan, hungThan, lunar = {}) => {
  // việc theo cát thần
  const iTruc = TrucKien(1, lunar.sMonth, lunar.sYear);
  let C2 = [],
    H2 = [],
    i = 0;
  let nghiSu = "",
    kiSu = "";

  for (i = 0; i < catThan.length; i++) {
    let c_su = iCatNhat3(catThan[i]);
    if (c_su.length) {
      C2 = countTag(C2, c_su);
    }
  }
  let nghiKiSu = iTrucNghiKi(TRUC12[iTruc[catThan.length]]);
  if (nghiKiSu != "") {
    if (nghiKiSu.match(/^(.+)(\;\s)(.+)$/)) {
      nghiSu = RegExp.$1;
      kiSu = RegExp.$3;
    }
  }
  if (nghiSu.length) {
    C2 = countTag(C2, nghiSu);
  }
  // việc theo hung thần
  // tính hung thần
  for (i = 0; i < hungThan.length; i++) {
    let h_su = iHungNhat3(hungThan[i]);
    if (h_su.length) {
      H2 = countTag(H2, h_su);
    }
  }
  if (kiSu.length) {
    H2 = countTag(H2, kiSu);
  }
  //-----------------------------
  compareTag(C2, H2);
  nghiSu = tag2Str(C2, "bách sự nghi dụng");
  kiSu = tag2Str(H2, "bách sự bất nghi");
  return { nghiSu, kiSu };
};

// Định ngày Phục Sinh
export function Easter(y) {
  let t2 = TietKhi(y, 5);
  let t2Date = new Date(Date.UTC(y, 2, t2, 0, 0, 0, 0));
  let t2Lunar = LunarDate(
    t2Date.getDate(),
    t2Date.getMonth() + 1,
    t2Date.getFullYear()
  );
  let mLen;
  if (t2Lunar.day < 15) mLen = 15 - t2Lunar.day;
  else
    mLen =
      (t2Lunar.isLeap ? leapDays(y) : monthDays(y, t2Lunar.month)) -
      t2Lunar.day +
      15;
  // 1000*60*60*24 = 86400000
  let mLunar15 = new Date(t2Date.getTime() + 86400000 * mLen);
  let Easter = new Date(
    mLunar15.getTime() + 86400000 * (7 - mLunar15.getUTCDay())
  );
  this.m = Easter.getUTCMonth();
  this.d = Easter.getUTCDate();
}

// Index to Cat_Nhat Array
export function iCatNhat(name) {
  if (name === "") return 0;
  let temp = "";
  temp += name;
  let i;
  for (i = 0; i < I_CAT_NHAT.length; i++) {
    if (temp.toLowerCase() === I_CAT_NHAT[i].name) break;
  }
  if (i < I_CAT_NHAT.length) return i + 1;
  return 0;
}

export function iCatNhatTu(i) {
  if (i && i <= I_CAT_NHAT.length) {
    return I_CAT_NHAT[i - 1].name;
  }
  return "";
}

export function iCatNhat2(name) {
  if (!name || name === "") return 0;
  const itemCatNhat = I_CAT_NHAT.find((item) => {
    return name.toLowerCase() === item.name;
  });
  return itemCatNhat.content;
}

export function iCatNhat3(name) {
  if (!name || name === "") return 0;
  const itemCatNhat = I_CAT_NHAT.find((item) => {
    return name.toLowerCase() === item.name;
  });
  return itemCatNhat.content;
}

// Index to Cat_Nhat Array
export function iHungNhat(name) {
  if (name === "") return 0;
  let i;
  let temp = "";
  if (name.match(" [(]")) {
    let j = name.indexOf(" (");
    for (i = 0; i < j; i++) temp += name.charAt(i);
  } else {
    temp = name;
  }
  for (i = 0; i < I_HUNG_NHAT.length; i++) {
    if (temp.toLowerCase() === I_HUNG_NHAT[i].name) break;
  }
  if (i < I_HUNG_NHAT.length) return i + 1;
  return 0;
}

export function iHungNhatTu(i) {
  if (i && i <= I_HUNG_NHAT.length) {
    return I_HUNG_NHAT[i - 1].name;
  }
  return "";
}

export function iHungNhat2(name) {
  if (name === "") return 0;
  let i;
  let temp = "";
  if (name.match(" [(]")) {
    let j = name.indexOf(" (");
    for (i = 0; i < j; i++) temp += name.charAt(i);
  } else temp += name;
  const itemHungNhat = I_HUNG_NHAT.find((item) => {
    return item.name === temp.toLowerCase();
  });
  return itemHungNhat.content;
}

export function iHungNhat3(name) {
  if (name === "") return 0;
  let temp = "";
  if (name.match(" [(]")) {
    const j = name.indexOf(" (");
    for (let i = 0; i < j; i++) temp += name.charAt(i);
  } else temp = name;
  const itemHungNhat = I_HUNG_NHAT.find((item) => {
    return item.name === temp.toLowerCase();
  });
  return itemHungNhat.content;
}

export function iTruc12(name) {
  if (!name || name === "") return 0;
  let index = 0;
  for (index = 0; index < I_12_TRUC.length; index++) {
    const item = I_12_TRUC[index];
    if (name.toLowerCase() === item.name.toLowerCase()) {
      break;
    }
  }
  if (index < I_12_TRUC.length) return index + 1;
  return 0;
}

export function iTrucNghiKi(name) {
  if (!name || name === "") return "";
  const itemTruc = I_12_TRUC.find((item) => {
    return name.toLowerCase() === item.name.toLocaleLowerCase();
  });
  return itemTruc.content;
}

export function iBanhToCan(name) {
  if (name === "") return 0;
  let i;
  let temp = "";
  temp += name;
  let R = "";
  for (i = 0; i < I_BANHTO_CAN.length; i++) {
    let item = "";
    item += I_BANHTO_CAN[i];
    let A = item.split(/: /);
    if (temp.toLowerCase() === A[0]) {
      R = name + " " + A[1] + " (ngày can " + name + " " + A[2] + ").";
      break;
    }
  }
  return R;
}

export function iBanhToChi(name) {
  if (name === "") return 0;
  let i;
  let temp = "";
  temp += name;
  let R = "";
  for (i = 0; i < I_BANHTO_CHI.length; i++) {
    let item = "";
    item += I_BANHTO_CHI[i];
    let A = item.split(/: /);
    if (temp.toLowerCase() === A[0]) {
      R = name + " " + A[1] + " (ngày chi " + name + " " + A[2] + ").";
      break;
    }
  }
  return R;
}

export function iCatThoiTu(i) {
  let name = "";
  if (i && i <= I_CAT_THOI.length) {
    name += I_CAT_THOI[i - 1];
    let A = name.split(/:/);
    return A[0];
  }
  return "";
}

// Index to Cat_Thoi Array
export function iCatThoi(name) {
  console.log("iCatThoi", name);
  if (!name || name === "") return 0;
  let index;
  for (index = 0; index < I_CAT_THOI.length; index++) {
    if (name.toLocaleLowerCase() === I_CAT_THOI[index].name.toLocaleLowerCase())
      break;
  }
  if (index < I_CAT_THOI.length) return index + 1;
  return 0;
}

export function iCatThoi3(name) {
  if (!name || name === "") return 0;
  const itemCatThoi = I_CAT_THOI.find((item) => {
    return item.name.toLocaleLowerCase() === name.toLocaleLowerCase();
  });
  return itemCatThoi.content;
}

export function iHungThoiTu(i) {
  let name = "";
  if (i && i <= I_HUNG_THOI.length) {
    name += I_HUNG_THOI[i - 1];
    let A = name.split(/:/);
    return A[0];
  }
  return "";
}

// Index to Hung_Thoi Array
export function iHungThoi(name) {
  if (!name || name === "") return 0;
  let index = 0;
  for (index = 0; index < I_HUNG_THOI.length; index++) {
    if (
      name.toLocaleLowerCase() === I_HUNG_THOI[index].name.toLocaleLowerCase()
    )
      break;
  }
  if (index < I_HUNG_THOI.length) return index + 1;
  return 0;
}

export function iHungThoi3(name) {
  if (!name || name === "") return 0;
  const itemHungThoi = I_HUNG_THOI.find((item) => {
    return item.name.toLocaleLowerCase() === name.toLocaleLowerCase();
  });
  return itemHungThoi.content;
}

// Break a string contains ',' into each item; sort items, then merge back to string
export function exp_sort(name) {
  if (name === "") return 0;
  if (!name.match(",")) return name;
  let items = [];
  let temp = "";
  let j = name.length;
  let c, i;
  for (i = 0; i < j; i++) {
    c = name.charAt(i);
    if (c != ",") temp += c;
    else if (temp.length) {
      items.push(temp);
      temp = "";
      if (name.charAt(i + 1) === " ") i++;
    }
  }
  if (temp.length) items.push(temp);
  items.sort();
  temp = "";
  for (i = 0; i < items.length; i++)
    temp += items[i] + (i + 1 < items.length ? ", " : "");
  return temp;
}

// Store to an array if a string (s) not already there
export function storeIt(M, S) {
  let j, i;
  if (S === "" || S === " " || S === ".") return M;
  let A = S.split(/, /);
  for (j = 0; j < A.length; j++) {
    let f = 0;
    // check for a duplicate
    for (i = 0; i < M.length; i++)
      if (M[i] === A[j]) {
        f = 1;
        break;
      }
    if (!f) M.push(A[j]);
  }
  M.sort();
  return M;
}

export function TagIt(name) {
  this.name = name;
  this.count = 1;
}

// Store to an array for a string (s) and if already there then increasing count
export function countTag(M, S) {
  let j, i;
  if (S === "" || S === " " || S === ".") return M;
  let A = S.split(/, /);
  for (j = 0; j < A.length; j++) {
    let f = 0;
    // check for a duplicate
    for (i = 0; i < M.length; i++) {
      if (M[i].name === A[j]) {
        M[i].count += 1;
        f = 1;
        break;
      }
    }
    if (!f) M.push(new TagIt(A[j]));
  }
  return M;
}

export function compareTag(A, B) {
  let j, i;
  for (j = 0; j < A.length; j++) {
    for (i = 0; i < B.length; i++) {
      if (A[j].name === B[i].name) {
        if (A[j].count === B[i].count) {
          A[j].count = 0;
          B[i].count = 0;
        } else if (A[j].count > B[i].count) {
          A[j].count = A[j].count - B[i].count;
          B[i].count = 0;
        } else {
          B[i].count = B[i].count - A[j].count;
          A[j].count = 0;
        }
      }
    }
  }
}

export function tag2Str(A, match) {
  let s = "",
    i;
  // put together all names
  for (i = 0; i < A.length; i++) {
    if (A[i].count) {
      s += A[i].name + (i + 1 < A.length ? ", " : "");
    }
  }
  // break down and sort names
  s = exp_sort(s);
  // break down into separate names
  let M = [];
  M = storeIt(M, s);
  // put together with HTML if necessary
  s = "";
  for (i = 0; i < M.length; i++) {
    if (M[i] === match) s += M[i] + (i + 1 < M.length ? ", " : ".");
    else s += M[i] + (i + 1 < M.length ? ", " : ".");
  }
  return s;
}

export function getDays(month, year) {
  // month: 0-11
  let daysInMonth = [31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31];
  if (month === 1)
    return (year % 4 === 0 && year % 100 != 0) || year % 400 === 0 ? 29 : 28;
  else return daysInMonth[month];
}

export function getIndexHour(hour) {
  let indexHour = 0;
  if (hour >= 23 && hour < 1) {
    indexHour = 0;
  } else if (hour >= 1 && hour < 3) {
    indexHour = 1;
  } else if (hour >= 3 && hour < 5) {
    indexHour = 2;
  } else if (hour >= 5 && hour < 7) {
    indexHour = 3;
  } else if (hour >= 7 && hour < 9) {
    indexHour = 4;
  } else if (hour >= 9 && hour < 11) {
    indexHour = 5;
  } else if (hour >= 11 && hour < 13) {
    indexHour = 6;
  } else if (hour >= 13 && hour < 15) {
    indexHour = 7;
  } else if (hour >= 15 && hour < 17) {
    indexHour = 8;
  } else if (hour >= 17 && hour < 19) {
    indexHour = 9;
  } else if (hour >= 19 && hour < 21) {
    indexHour = 10;
  } else if (hour >= 21 && hour < 23) {
    indexHour = 11;
  }
  return indexHour;
}

export function lunarMonthVietnamese() {
  return [
    "giêng",
    "hai",
    "ba",
    "tư",
    "năm",
    "sáu",
    "bảy",
    "tám",
    "chín",
    "mười",
    "11",
    "chạp",
  ];
}

let nhuan = false;

export function getDaiAnStartAt(monthAl, dayAl, nhuan) {
  if (nhuan) {
    if (dayAl > 15) {
      monthAl += 1;
    }
  }
  const H_TYPE_NAME = [
    "Đại An",
    "Lưu Liên",
    "Tốc Kỵ",
    "Xích Khẩu",
    "Tiểu Cát",
    "Không Vong",
  ];
  const H_TYPE_STATUS = ["tốt", "xấu", "tốt", "xấu", "tốt", "xấu"];
  const H_P_NAME = [
    "daiAn",
    "luuLien",
    "tocKy",
    "xichKhau",
    "tieuCat",
    "khongVong",
  ];

  const day1StartAt = (monthAl % 6) - 1; // Vị trí khởi ngày
  let tyStartAt; // Vị trí khởi giờ
  for (let i = 0; i < dayAl; i++) {
    tyStartAt = (day1StartAt + i) % 6;
  }
  // Đại an bắt đầu tại địa chi nào?
  const daiAnStartAtDiaChiIndex = (6 - tyStartAt) % 6;
  const result = {};
  for (let i = 0; i < 6; i++) {
    let dcIndex = daiAnStartAtDiaChiIndex + i;
    let dcIndexNext = (dcIndex + 6) % 12;
    result[H_P_NAME[i]] = {
      name: H_TYPE_NAME[i],
      status: H_TYPE_STATUS[i],
      hours: [
        `${CHI[dcIndex]} (${CHI_GIO[dcIndex]} )`,
        `${CHI[dcIndexNext]} (${CHI_GIO[dcIndexNext]} )`,
      ],
    };
  }
  // console.log(result);
  return result;
}

export function gioXuatHanh(lunar) {
  const checkLeapMonth = leapMonth(lunar.year);
  if (checkLeapMonth != 0) nhuan = true;
  return getDaiAnStartAt(lunar.month, lunar.day);
  /*
  let xuatHanh0 = [
      "Mão(5h-7h)<br>Dậu(17h-19h)",//Lưu Niên
      "Thìn(7h-9h)<br>Tuất(19h-21h)",//Tốc Hỷ
      "Tị(9h-11h)<br>Hợi(21h-23h)",//Xích Khấu
      "Thân(15h-17h)<br>Dần(3h-5h)",//Đại An
      "Mùi(13h-15h)<br>Sửu(1h-3h)",//Không Vong
      "Ngọ(11h-13h)<br>Tý(23h-1h)"//Tiểu Cát
      //"Ngọ(11h-13h)<br>Thân(15h-17h)"//Tiểu Cát
  ]

  let xuatHanh1 = [
      "Dần(3h-5h)<br>Thân(15h-17h)",
      "Mão(5h-7h)<br>Dậu(17h-19h)",
      "Thìn(7h-9h)<br>Tuất(19h-21h)",
      "Mùi(13h-15h)<br>Sửu(1h-3h)",
      "Ngọ(11h-13h)<br>Tý(23h-1h)",
      "Tị(9h-11h)<br>Hợi(21h-23h)"
      //"Hợi(21h-23h)<br>Thân(15h-17h)"
  ]

  let xuatHanh2 = [
      "Sửu(1h-3h)<br>Mùi(13h-15h)",
      "Dần(3h-5h)<br>Thân(15h-17h)",
      "Mão(5h-7h)<br>Dậu(17h-19h)",
      "Ngọ(11h-13h)<br>Tý(23h-1h)",
      "Tị(9h-11h)<br>Hợi(21h-23h)",
      "Thìn(7h-9h)<br>Tuất(19h-21h)"
      //"Tuất(19h-21h)<br>Thân(15h-17h)"
  ]

  let xuatHanh3 = [
      "Tý(23h-1h)<br>Ngọ(11h-13h)",
      "Sửu(1h-3h)<br>Mùi(13h-15h)",
      "Dần(3h-5h)<br>Thân(15h-17h)",
      "Tị(9h-11h)<br>Hợi(21h-23h)",
      "Thìn(7h-9h)<br>Tuất(19h-21h)",
      "Mão(5h-7h)<br>Dậu(17h-19h)",
      //"Dậu(17h-19h)<br>Thân(15h-17h)"
  ]

  let xuatHanh4 = [
      "Tị(9h-11h)<br>Hợi(21h-23h)",
      "Ngọ(11h-13h)<br>Tý(23h-1h)",
      "Mùi(13h-15h)<br>Sửu(1h-3h)",
      "Tuất(19h-21h)<br>Thìn(7h-9h)",
      "Dậu(17h-19h)<br>Mão(5h-7h)",
      "Thân(15h-17h)<br>Dần(3h-5h)"
      //"Ngọ(11h-13h)<br>Thân(15h-17h)"
  ]

  let xuatHanh5 = [
      "Thìn(7h-9h)<br>Tuất(19h-21h)",
      "Tị(9h-11h)<br>Hợi(21h-23h)",
      "Ngọ(11h-13h)<br>Tý(23h-1h)",
      "Dậu(17h-19h)<br>Mão(5h-7h)",
      "Thân(15h-17h)<br>Dần(3h-5h)",
      "Mùi(13h-15h)<br>Sửu(1h-3h)",
      //"Hợi(21h-23h)<br>Thân(15h-17h)"
  ]

  let total = lunar.day + lunar.month;
  console.log(total % 6);
  switch(total % 6) {
      case 1:
          return xuatHanh1;
          break;
      case 2:
          return xuatHanh2;
          break;
      case 3:
          return xuatHanh3;
          break;
      case 4:
          return xuatHanh4;
          break;
      case 5:
          return xuatHanh5;
          break;
      default:
          return xuatHanh0;
  }

  */
}

// '<a class=lnk3 href=cat_tinh.htm#'+iCatNhat(than[i])+'>'+than[i]+'</a>'
export function LC1(name) {
  let loc = iCatNhat(name);
  let L = name;
  return L;
}

export function LC2(name) {
  // let loc = iCatNhat(name);
  let L = name;
  return L;
}

//'<a class=lnk4 href=hung_tinh.htm#'+iHungNhat(than[i])+'>'+than[i]+'</a>'
export function LH1(name) {
  let loc = iHungNhat(name);
  let L = "<b>" + name + "</b>";
  return L;
}

export function LH2(name) {
  let loc = iHungNhat(name);
  let L = name;
  return L;
}

export function TC1(name1, name2) {
  let loc = iCatThoi(name1);
  let L = "<a class=lnk3 ";
  if (name2 === "") L += ">" + name1 + "</a>";
  else L += ">" + name1 + "</a> <I>" + name2 + "</I>";
  return L;
}

export function TC2(name1, name2) {
  let loc = iCatThoi(name1);
  let L = "<a class=lnk1 ";
  if (name2 === "") L += ">" + name1 + "</a>";
  else L += ">" + name1 + "</a> <I>" + name2 + "</I>";
  return L;
}

export function TH1(name1, name2) {
  let loc = iHungThoi(name1);
  let L = "<a class=lnk4 ";
  loc += 50;
  if (name2 === "") L += name1 + "</a>";
  else L += loc + '">' + name1 + "</a> <I>" + name2 + "</I>";
  return L;
}

export function TH2(name1, name2) {
  let loc = iHungThoi(name1);
  let L = "<a class=lnk2 ";
  loc += 50;
  if (name2 === "") L += loc + '">' + name1 + "</a>";
  else L += loc + '">' + name1 + "</a> <I>" + name2 + "</I>";
  return L;
}

// Xem Thời Thần bằng Can & Chi ngày
function layGio(lunar) {
  //let can_n = (lunar.year-1900+36)%10; // Can Vị của năm
  let can_t = ((i_year - 1900) * 12 + (i_mon - 1) + 12) % 10; // Can Vị của tháng
  if (i_day >= lunar.t) can_t = ((i_year - 1900) * 12 + (i_mon - 1) + 13) % 10;
  let can = canVi(ThienCan(lunar.days));
  let chi = chiVi(DiaChi(lunar.days));
  let Tiet = layTiet(lunar.sYear, lunar.sMonth, lunar.sDay);
  let KHau = khiHau(lunar.sYear, lunar.sMonth, lunar.sDay);
  let i,
    j = 0,
    k,
    f = 0,
    c;
  let quidang = quiDangThienMon(KHau, lunar.days);
  let dai4thoi = tuDaiCatThoi(KHau);
  let hythan = thoiHyThan(can);
  let thxa = thoiThienXa(can);
  let taqn = thoiThienAtQuiNhan(can);
  let tqqn = thoiThienQuanQuiNhan(can);
  let ptqn = thoiPhucTinhQuiNhan(can);
  let dquy = thoiDuongQuy(can);
  let aquy = thoiAmQuy(can);
  let dthai = thoiThaiDuong(can);
  let athai = thoiThaiAm(can);
  let trsinh = thoiTruongSinh(can);
  let dvuong = thoiDeVuong(can);
  let daitien = thoiLaThienDaiTien(can);
  let chop = thoiNguHop(can);
  let p5 = thoiNguPhu(can);
  let dphu = thoiDuongPhu(can);
  let quoc = thoiQuocAn(can);
  let bloc = thoiBatLoc(can);
  let thuy = thoiThuyTinh(can);
  let moc = thoiMocTinh(can);
  let hoa = thoiHoaTinh(can);
  let tho = thoiThoTinh(can);
  let kim = thoiKimTinh(can);
  let mt = thoiMinhTinh(Tiet);
  let tt = layHHD(chi);
  let hh = layTHD(chi);
  let tk = thoiKien(chi);
  let h6 = thoiLucHop(chi);
  let h3 = thoiTamHop(chi);
  let dma = thoiDichMa(chi);
  let vuk = thoiVuKhuc(chi);
  let tham = thoiThamLang(chi);
  let hbat = thoiHuuBat(chi);
  let tphu = thoiTaPhu(chi);

  let bat5 = thoiNguBatNgo(can);
  let quy = thoiNguQuy(can);
  let kdo = thoiKeDo(can);
  let lhau = thoiLaHau(can);
  let daithoai = thoiLaThienDaiThoai(can);
  let mau6 = thoiLucMau(can);
  let mokho = thoiMoKho(can);
  let pha = thoiXungPha(chi);
  let hinh = thoi3Hinh(chi);
  let hinh6 = thoi6Hinh(chi);
  let hai = thoi6Hai(chi);
  let tcuong = thoiThienCuong(chi);
  let hkhoi = thoiHaKhoi(chi);
  let cthan = thoiCoThan(chi);
  let quatu = thoiQuaTu(chi);
  let cauthuc = thoiThienCauHaThuc(chi);
  let tuan = khongVong(CAN[can], CHI[chi]);
  let triet = gioKhongVong(CAN[can]);
  let comosat = thoiCoMoSat(chi);
  let kiepsat = thoiKiepSat(chi);
  let bthien = thoiThienBinh(can);
  let bdia = thoiDiaBinh(can);
  let bloi = thoiLoiBinh(can);
  let thtac = thoiThienTac(can);
  let s, percent;

  for (i = 0; i < 12; i++) {
    let cat = [];
    let hung = [];
    let CanGio = ThoiCan(CAN[can], i);
    let canchi = CanGio + " " + CHI[i];
    let id = "cc" + (i + 1 < 10 ? "0" : "") + (i + 1);
    let xc = 0;
    let CS = []; // cát sự
    let HS = []; // hung sự
    let su = "";
    let can_g = canVi(CanGio);

    document.getElementById(id).innerHTML = canchi;

    id = "tt" + (i + 1 < 10 ? "0" : "") + (i + 1);
    j = hh[i];
    k = tt[i] - 1;
    // Hoàng Hắc Đạo
    let name = H_H_DAO[k];
    if (j) {
      f = 1;
      s = "<font color=green>" + TC1(name, "(" + H_D_CT[j - 1] + " tinh)");
      su = iCatThoi3(name);
      if (su.length) CS = countTag(CS, su);
    } else {
      f = 0;
      s = "<font color=brown>" + TH1(name, "(" + H_D_HT[k] + ")");
      su = iHungThoi3(name);
      if (su.length) HS = countTag(HS, su);
    }

    if (i === taqn[0] || i === taqn[1]) {
      cat.push(TC1("Thiên Ất", "Quí Nhân"));
      su = iCatThoi3("Thiên Ất");
      if (su.length) CS = countTag(CS, su);
      xc += 3;
    }
    if (i === tqqn[0] || i === tqqn[1]) {
      cat.push(TC1("Thiên Quan", "Quí Nhân"));
      su = iCatThoi3("Thiên Quan");
      if (su.length) CS = countTag(CS, su);
      xc += 3;
    }
    if (i === ptqn) {
      cat.push(TC1("Phúc Tinh", "Quí Nhân"));
      su = iCatThoi3("Phúc Tinh");
      if (su.length) CS = countTag(CS, su);
      xc += 2;
    }
    if (i === quidang[0] || i === quidang[1]) {
      cat.push(TC1("Quý Đăng", "Thiên Môn"));
      su = iCatThoi3("Quý Đăng");
      if (su.length) CS = countTag(CS, su);
      xc += 3;
    }
    if (
      i === dai4thoi[0] ||
      i === dai4thoi[1] ||
      i === dai4thoi[2] ||
      i === dai4thoi[3]
    ) {
      cat.push(TC1("Tứ Đại", "Cát Thời"));
      su = iCatThoi3("Tứ Đại");
      if (su.length) CS = countTag(CS, su);
      xc += 3;
    }
    //if (i==dquy) cat.push(TC2('Dương Quý', 'Nhân'));
    //if (i==aquy) cat.push(TC2('Âm Quý', 'Nhân'));

    xc += cat.length * 2; // đặc biệt 2 điểm cho những thần này

    if (i === h3[0] || i === h3[1]) {
      cat.push(TC1("Tam Hợp", ""));
      su = iCatThoi3("Tam Hợp");
      if (su.length) CS = countTag(CS, su);
      xc += 2;
    }

    if (i === hythan) {
      cat.push(TC2("Hỷ Thần", ""));
      su = iCatThoi3("Hỷ Thần");
      if (su.length) CS = countTag(CS, su);
    }
    if (i === thxa[0] || i === thxa[1]) {
      cat.push(TC2("Thiên Xá", ""));
      su = iCatThoi3("Thiên Xá");
      if (su.length) CS = countTag(CS, su);
    }
    if (i === dthai[0] || i === dthai[1]) {
      cat.push(TC2("Thái Dương", ""));
      su = iCatThoi3("Thái Dương");
      if (su.length) CS = countTag(CS, su);
    }
    if (i === athai[0] || i === athai[1]) {
      cat.push(TC2("Thái Âm", ""));
      su = iCatThoi3("Thái Âm");
      if (su.length) CS = countTag(CS, su);
    }
    if (i === trsinh) {
      cat.push(TC2("Trường Sinh", ""));
      su = iCatThoi3("Trường Sinh");
      if (su.length) CS = countTag(CS, su);
    }
    if (i === dvuong) {
      cat.push(TC2("Đế Vượng", ""));
      su = iCatThoi3("Đế Vượng");
      if (su.length) CS = countTag(CS, su);
    }
    if (i === daitien) {
      cat.push(TC2("La Thiên", "Đại Tiến"));
      su = iCatThoi3("La Thiên");
      if (su.length) CS = countTag(CS, su);
    }
    if (i === chop) {
      cat.push(TC2("Ngũ Hợp", ""));
      su = iCatThoi3("Ngũ Hợp");
      if (su.length) CS = countTag(CS, su);
    }
    if (i === p5) {
      cat.push(TC2("Ngũ Phù", ""));
      su = iCatThoi3("Ngũ Phù");
      if (su.length) CS = countTag(CS, su);
    }
    if (i === dphu) {
      cat.push(TC2("Đường Phù", ""));
      su = iCatThoi3("Đường Phù");
      if (su.length) CS = countTag(CS, su);
    }
    if (i === quoc) {
      cat.push(TC2("Quốc Ấn", ""));
      su = iCatThoi3("Quốc Ấn");
      if (su.length) CS = countTag(CS, su);
    }
    if (i === bloc) {
      cat.push(TC2("Nhật Lộc", ""));
      su = iCatThoi3("Nhật Lộc");
      if (su.length) CS = countTag(CS, su);
    }
    if (i === tk) {
      cat.push(TC2("Thời Kiến", ""));
      su = iCatThoi3("Thời Kiến");
      if (su.length) CS = countTag(CS, su);
    }
    if (i === h6) {
      cat.push(TC2("Lục Hợp", ""));
      su = iCatThoi3("Lục Hợp");
      if (su.length) CS = countTag(CS, su);
    }
    if (i === dma) {
      cat.push(TC2("Dịch Mã", ""));
      su = iCatThoi3("Dịch Mã");
      if (su.length) CS = countTag(CS, su);
    }
    if (i === vuk[0] || i === vuk[1]) {
      cat.push(TC2("Vũ Khúc", ""));
      su = iCatThoi3("Vũ Khúc");
      if (su.length) CS = countTag(CS, su);
    }
    if (i === tham[0] || i === tham[1]) {
      cat.push(TC2("Tham Lang", ""));
      su = iCatThoi3("Tham Lang");
      if (su.length) CS = countTag(CS, su);
    }
    if (i === tphu[0] || i === tphu[1]) {
      cat.push(TC2("Tả Phụ", ""));
      su = iCatThoi3("Tả Phụ");
      if (su.length) CS = countTag(CS, su);
    }
    if (i === hbat[0] || i === hbat[1]) {
      cat.push(TC2("Hữu Bật", ""));
      su = iCatThoi3("Hữu Bật");
      if (su.length) CS = countTag(CS, su);
    }
    if (i === thuy[0] || i === thuy[1]) {
      cat.push(TC2("Thủy Tinh", ""));
      su = iCatThoi3("Thủy Tinh");
      if (su.length) CS = countTag(CS, su);
    }
    if (i === moc[0] || i === moc[1]) {
      cat.push(TC2("Mộc Tinh", ""));
      su = iCatThoi3("Mộc Tinh");
      if (su.length) CS = countTag(CS, su);
    }
    if (i === kim[0] || i === kim[1]) {
      cat.push(TC2("Kim Tinh", ""));
      su = iCatThoi3("Kim Tinh");
      if (su.length) CS = countTag(CS, su);
    }
    if (thoiTyKien(can, canVi(ThoiCan(CAN[can], i)))) {
      cat.push(TC2("Tỷ Kiên", ""));
      su = iCatThoi3("Tỷ Kiên");
      if (su.length) CS = countTag(CS, su);
    }
    if (i === mt) cat.push(TC2("Minh Tinh", ""));

    if (ThoiCan(CAN[can], i) === CAN[bat5]) {
      hung.push(TH2("Ngũ Bất Ngộ", ""));
      su = iHungThoi3("Ngũ Bất Ngộ");
      if (su.length) HS = countTag(HS, su);
    }
    if (i === quy[0] || i === quy[1]) {
      hung.push(TH2("Ngũ Quỷ", ""));
      su = iHungThoi3("Ngũ Quỷ");
      if (su.length) HS = countTag(HS, su);
    }
    if (i === kdo) {
      hung.push(TH2("Kế Đô", ""));
      su = iHungThoi3("Kế Đô");
      if (su.length) HS = countTag(HS, su);
    }
    if (i === lhau[0] || i === lhau[1]) {
      hung.push(TH2("La Hầu", ""));
      su = iHungThoi3("La Hầu");
      if (su.length) HS = countTag(HS, su);
    }
    if (i === pha) {
      hung.push(TH1("Thời Phá", ""));
      su = iHungThoi3("Thời Phá");
      if (su.length) HS = countTag(HS, su);
      xc -= 2;
    }
    if (i === hinh || i === hinh6) {
      hung.push(TH2("Thời Hình", ""));
      su = iHungThoi3("Thời Hình");
      if (su.length) HS = countTag(HS, su);
    }
    if (i === hai) {
      hung.push(TH2("Thời Hại", ""));
      su = iHungThoi3("Thời Hại");
      if (su.length) HS = countTag(HS, su);
    }
    if (i === tcuong) {
      hung.push(TH2("Thiên Cương", ""));
      su = iHungThoi3("Thiên Cương");
      if (su.length) HS = countTag(HS, su);
    }
    if (i === hkhoi) {
      hung.push(TH2("Hà Khôi", ""));
      su = iHungThoi3("Hà Khôi");
      if (su.length) HS = countTag(HS, su);
    }
    if (i === cthan) {
      hung.push(TH2("Cô Thần", ""));
      su = iHungThoi3("Cô Thần");
      if (su.length) HS = countTag(HS, su);
    }
    if (i === quatu) {
      hung.push(TH2("Quả Tú", ""));
      su = iHungThoi3("Quả Tú");
      if (su.length) HS = countTag(HS, su);
    }
    if (i === daithoai) {
      hung.push(TH2("La Thiên", "Đại Thoái"));
      su = iHungThoi3("La Thiên");
      if (su.length) HS = countTag(HS, su);
    }
    if (i === cauthuc) {
      hung.push(TH2("Thiên Cẩu", "Hạ Thực"));
      su = iHungThoi3("Thiên Cẩu");
      if (su.length) HS = countTag(HS, su);
    }
    if (i === mau6) {
      hung.push(TH2("Lục Mậu", ""));
      su = iHungThoi3("Lục Mậu");
      if (su.length) HS = countTag(HS, su);
    }
    if (i === mokho) {
      hung.push(TH2("Nhật Mộ", ""));
      su = iHungThoi3("Nhật Mộ");
      if (su.length) HS = countTag(HS, su);
    }
    if (i === tuan || i === tuan + 1) {
      hung.push(TH2("Tuần Trung", "Không Vong"));
      su = iHungThoi3("Tuần Trung");
      if (su.length) HS = countTag(HS, su);
    }
    if (i === triet || i === triet + 1) {
      hung.push(TH2("Triệt Lộ", "Không Vong"));
      su = iHungThoi3("Triệt Lộ");
      if (su.length) HS = countTag(HS, su);
    }
    if (i === hoa[0] || i === hoa[1]) {
      hung.push(TH2("Hỏa Tinh", ""));
      su = iHungThoi3("Hỏa Tinh");
      if (su.length) HS = countTag(HS, su);
    }
    if (i === tho[0] || i === tho[1]) {
      hung.push(TH2("Thổ Tinh", ""));
      su = iHungThoi3("Thổ Tinh");
      if (su.length) HS = countTag(HS, su);
    }
    if (i === comosat) {
      hung.push(TH2("Cổ Mộ Sát", ""));
      su = iHungThoi3("Cổ Mộ Sát");
      if (su.length) HS = countTag(HS, su);
    }
    if (i === kiepsat) {
      hung.push(TH2("Kiếp Sát", ""));
      su = iHungThoi3("Kiếp Sát");
      if (su.length) HS = countTag(HS, su);
    }
    if (i === bthien[0] || i === bthien[1]) {
      hung.push(TH2("Thiên Binh", ""));
      su = iHungThoi3("Thiên Binh");
      if (su.length) HS = countTag(HS, su);
    }
    if (i === bdia[0] || i === bdia[1]) {
      hung.push(TH2("Địa Binh", ""));
      su = iHungThoi3("Địa Binh");
      if (su.length) HS = countTag(HS, su);
    }
    if (i === bloi[0] || i === bloi[1]) {
      hung.push(TH2("Lôi Binh", ""));
      su = iHungThoi3("Lôi Binh");
      if (su.length) HS = countTag(HS, su);
    }
    if (i === thtac[0] || i === thtac[1]) {
      hung.push(TH2("Thiên Tặc", ""));
      su = iHungThoi3("Thiên Tặc");
      if (su.length) HS = countTag(HS, su);
    }
    if (thoiCuuXu(canVi(ThoiCan(CAN[can], i)), i)) {
      hung.push(TH2("Cửu Xú", ""));
      su = iHungThoi3("Cửu Xú");
      if (su.length) HS = countTag(HS, su);
    }

    if (f) {
      for (c = 0; c < cat.length; c++) s += ", " + cat[c];
      s += "</font><font color=brown>";
      for (c = 0; c < hung.length; c++) s += ", " + hung[c];
      percent =
        ((3 + xc + cat.length - hung.length) /
          (3 + xc + cat.length + hung.length)) *
        100;
    } else {
      for (c = 0; c < hung.length; c++) s += ", " + hung[c];
      s += "</font><font color=green>";
      for (c = 0; c < cat.length; c++) s += ", " + cat[c];
      percent =
        ((xc + cat.length - hung.length - 3) /
          (3 + xc + cat.length + hung.length)) *
        100;
    }
    s += "</font></td></tr></table>";
    document.getElementById(id).innerHTML = s;

    compareTag(CS, HS);
    su = tag2Str(CS, "***");
    if (su != "") {
      s = "<FONT COLOR=#003399>" + su + "</FONT>";
    } else s = "Bất nghi";
    id = "tn" + (i + 1 < 10 ? "0" : "") + (i + 1);
    document.getElementById(id).innerHTML = s;
    su = tag2Str(HS, "bách sự bất lợi");
    let s3 = thoi3SatMenh(i);
    s = "";
    if (su != "") {
      s = "<FONT COLOR=#AA22CC>" + su + "</FONT>";
    }
    if (i === chi && s3.length) {
      if (s.length) s += "<br>";
      s += "<font color=red>Giờ " + CHI[i] + " Tam Sát kị mệnh tuổi ";
      for (let j = 0; j < 3; j++) s += CHI[s3[j]] + (j + 1 === 3 ? "." : ", ");
      s += "</font>";
    }
    if (s === "") s = "Bất kị";
    id = "tk" + (i + 1 < 10 ? "0" : "") + (i + 1);
    document.getElementById(id).innerHTML = s;

    percent = parseInt(percent);
    if (percent < 0) percent = 0;

    id = "kq" + (i + 1 < 10 ? "0" : "") + (i + 1);
    document.getElementById(id).innerHTML = percent + "%";

    let starAvai = 0;
    let starInvi = 0;
    let star = "";
    if (percent >= 0 && percent < 20) {
      starAvai = 0;
      starInvi = 5;
    }
    if (percent >= 20 && percent < 40) {
      starAvai = 1;
      starInvi = 4;
    }
    if (percent >= 40 && percent < 60) {
      starAvai = 2;
      starInvi = 3;
    }
    if (percent >= 60 && percent < 80) {
      starAvai = 3;
      starInvi = 2;
    }
    if (percent >= 80 && percent < 100) {
      starAvai = 4;
      starInvi = 1;
    }
    if (percent >= 100) {
      starAvai = 5;
      starInvi = 0;
    }

    for (let iz = 1; iz <= starAvai; iz++) {
      star += '<i class="fa fa-star"></i>';
    }
    for (let iz = 1; iz <= starInvi; iz++) {
      star += '<i class="fa fa-star-o"></i>';
    }
    // $('#kq' + ((i + 1) < 10 ? "0" : "") + (i + 1)).html(star);
    for (c = 0; c < cat.length; c++) cat.pop();
    for (c = 0; c < hung.length; c++) hung.pop();
  }
}

export default {
  AmLich,
  AmLichFull,
  CanChi,
  CanChiNapAm,
  NameOfMonth,
  NameOfDate,
  NameOfYear,
  NameOfTietKhi,
};
