// PHI TINH

let phiTinhPresenter = [5, 2, 1, 2, 2, 1, 2, 5];
let DuongDonThuongNguyen = ["Đông Chí", "Tiểu Hàn", "Đại Hàn", "Lập Xuân"];
let DuongDonTrungNguyen = ["Vũ Thủy", "Kim Trập", "Xuân Phân", "Thanh Minh"];
let DuongDonHaNguyen = ["Cốc Vũ", "Lập Hạ", "Tiểu Mãn", "M. Chủng"];

let AmDonThuongNguyen = ["Hạ Chí", "Tiểu Thử", "Đại Thử", "Lập Thu"];
let AmDonTrungNguyen = ["Xử Thử", "Bạch lộ", "Thu Phân", "Hàn Lộ"];
let AmDonHaNguyen = ["S. Giáng", "Lập Đông", "Tiểu Tuyết", "Đại Tuyết"];

let TuanGiapTy = ["Giáp Tý", "Ất Sửu", "Bính Dần", "Đinh Mão", "Mậu Thìn", "Kỷ Tị", "Canh Ngọ", "Tân Mùi", "Nhâm Thân", "Quý Dậu"];
let TuanGiapTuat = ["Giáp Tuất", "Ất Hợi", "Bính Tý", "Đinh Sửu", "Mậu Dần", "Kỷ Mão", "Canh Thìn", "Tân Tị", "Nhâm Ngọ", "Quý Mùi"];
let TuanGiapThan = ["Giáp Thân", "Ất Dậu", "Bính Tuất", "Đinh Hợi", "Mậu Tý", "Kỷ Sửu", "Canh Dần", "Tân Mão", "Nhâm Thìn", "Quý Tị"];
let TuanGiapNgo = ["Giáp Ngọ", "Ất Mùi", "Bính Thân", "Đinh Dậu", "Mậu Tuất", "Kỷ Hợi", "Canh Tý", "Tân Sửu", "Nhâm Dần", "Quý Mão"];
let TuanGiapThin = ["Giáp Thìn", "Ất Tị", "Bính Ngọ", "Đinh Mùi", "Mậu Thân", "Kỷ Dậu", "Canh Tuất", "Tân Hợi", "Nhâm Tý", "Quý Sửu"];
let TuanGiapDan = ["Giáp Dần", "Ất Mão", "Bính Thìn", "Đinh Tị", "Mậu Ngọ", "Kỷ Mùi", "Canh Thân", "Tân Dậu", "Nhâm Tuất", "Quý Hợi"];

const TIET = ["Tiểu Hàn", "Đại Hàn", "Lập Xuân", "Vũ Thủy", "Kinh Trập", "Xuân Phân", "Thanh Minh", "Cốc Vũ",
  "Lập Hạ", "Tiểu Mãn", "Mang Chủng", "Hạ Chí", "Tiểu Thử", "Đại Thử", "Lập Thu", "Xử Thử",
  "Bạch Lộ", "Thu Phân", "Hàn Lộ", "Sương Giáng", "Lập Đông", "Tiểu Tuyết", "Đại Tuyết", "Đông Chí"];

function totalN(n) {
  let tong = 0;
  let m = 0;
  while (n > 0) {
    m = n % 10;
    if (m != 9) {
      tong += m;
    }
    n /= 10;
  }
  return tong;
}

function tinhVan(year) {
  //Niên Nguyên - Năm
  //ex: (2018 - 1684)/60 = 5 -> 5 * 60 + 1684 = 1984
  let soNien = (year - 1684) / 60;
  //1684,1744,1804,1864....
  let nam = soNien * 60 + 1684;
  //Tính vận
  let offset = (year - nam) / 20;

  return (soNien % 3) * 3 + 1 + offset;
}

function getListPhiTinh(numberPhitinh) {
  let result = [];
  //let start = numberPhitinh - 1; LDS APPS
  let start = numberPhitinh;
  if (start == 0) start = 9;
  result.push(Math.round(start));

  for (i = 0; i < 8; i++) {
    let number = (start + phiTinhPresenter[i]) % 9;
    if (number == 0) {
      number = 9;
    }
    result.push(Math.round(number));
    start = number;
  }
  return result;
}

// it: OBJ ngay duong hien tai
function nienPhiTinh(dd, mm, yy) {
  let lunar = new AmLich(dd, mm, yy);
  let year = lunar.year;
  let nienPT = totalN(year);
  nienPT = 11 - nienPT;
  switch (nienPT) {
    case 0:
      nienPT = 9;
      break;
    case 5:
      let van = tinhVan(year);
      if (van % 2 == 0) {
        nienPT = 8;
      } else {
        nienPT = 2;
      };
      break;
    default:
      nienPT = nienPT;
      break;
  }
  return nienPT;
}

function nguyetPhiTinh(dd, mm, yy) {
  let year = yy;
  let lunar = new AmLich(dd, mm, yy);

  let canChiYear = yearLunarToCanChi();
  let canChiMonth = solarToCanChi();

  switch (canChiMonth.chi) {
    case "Dần":
      if (canChiYear.chi == 'Tý' || canChiYear.chi == 'Ngọ' || canChiYear.chi == 'Mão' || canChiYear.chi == 'Dậu') {
        phiTinh = 8;
      } else if (canChiYear.chi == 'Thìn' || canChiYear.chi == 'Tuất' || canChiYear.chi == 'Sửu' || canChiYear.chi == 'Mùi') {
        phiTinh = 5;
      } else {
        phiTinh = 2;
      }
      break;
    case "Mão":
      if (canChiYear.chi == 'Tý' || canChiYear.chi == 'Ngọ' || canChiYear.chi == 'Mão' || canChiYear.chi == 'Dậu') {
        phiTinh = 7;
      } else if (canChiYear.chi == 'Thìn' || canChiYear.chi == 'Tuất' || canChiYear.chi == 'Sửu' || canChiYear.chi == 'Mùi') {
        phiTinh = 4;
      } else {
        phiTinh = 1;
      }
      break;
    case "Thìn":
      if (canChiYear.chi == 'Tý' || canChiYear.chi == 'Ngọ' || canChiYear.chi == 'Mão' || canChiYear.chi == 'Dậu') {
        phiTinh = 6;
      } else if (canChiYear.chi == 'Thìn' || canChiYear.chi == 'Tuất' || canChiYear.chi == 'Sửu' || canChiYear.chi == 'Mùi') {
        phiTinh = 3;
      } else {
        phiTinh = 9;
      }
      break;
    case "Tị":
      if (canChiYear.chi == 'Tý' || canChiYear.chi == 'Ngọ' || canChiYear.chi == 'Mão' || canChiYear.chi == 'Dậu') {
        phiTinh = 5;
      } else if (canChiYear.chi == 'Thìn' || canChiYear.chi == 'Tuất' || canChiYear.chi == 'Sửu' || canChiYear.chi == 'Mùi') {
        phiTinh = 2;
      } else {
        phiTinh = 8;
      }
      break;
    case "Ngọ":
      if (canChiYear.chi == 'Tý' || canChiYear.chi == 'Ngọ' || canChiYear.chi == 'Mão' || canChiYear.chi == 'Dậu') {
        phiTinh = 4;
      } else if (canChiYear.chi == 'Thìn' || canChiYear.chi == 'Tuất' || canChiYear.chi == 'Sửu' || canChiYear.chi == 'Mùi') {
        phiTinh = 1;
      } else {
        phiTinh = 7;
      }
      break;
    case "Mùi":
      if (canChiYear.chi == 'Tý' || canChiYear.chi == 'Ngọ' || canChiYear.chi == 'Mão' || canChiYear.chi == 'Dậu') {
        phiTinh = 3;
      } else if (canChiYear.chi == 'Thìn' || canChiYear.chi == 'Tuất' || canChiYear.chi == 'Sửu' || canChiYear.chi == 'Mùi') {
        phiTinh = 9;
      } else {
        phiTinh = 6;
      }
      break;
    case "Thân":
      if (canChiYear.chi == 'Tý' || canChiYear.chi == 'Ngọ' || canChiYear.chi == 'Mão' || canChiYear.chi == 'Dậu') {
        phiTinh = 2;
      } else if (canChiYear.chi == 'Thìn' || canChiYear.chi == 'Tuất' || canChiYear.chi == 'Sửu' || canChiYear.chi == 'Mùi') {
        phiTinh = 8;
      } else {
        phiTinh = 5;
      }
      break;
    case "Dậu":
      if (canChiYear.chi == 'Tý' || canChiYear.chi == 'Ngọ' || canChiYear.chi == 'Mão' || canChiYear.chi == 'Dậu') {
        phiTinh = 1;
      } else if (canChiYear.chi == 'Thìn' || canChiYear.chi == 'Tuất' || canChiYear.chi == 'Sửu' || canChiYear.chi == 'Mùi') {
        phiTinh = 7;
      } else {
        phiTinh = 4;
      }
      break;
    case "Tuất":
      if (canChiYear.chi == 'Tý' || canChiYear.chi == 'Ngọ' || canChiYear.chi == 'Mão' || canChiYear.chi == 'Dậu') {
        phiTinh = 9;
      } else if (canChiYear.chi == 'Thìn' || canChiYear.chi == 'Tuất' || canChiYear.chi == 'Sửu' || canChiYear.chi == 'Mùi') {
        phiTinh = 6;
      } else {
        phiTinh = 3;
      }
      break;
    case "Hợi":
      if (canChiYear.chi == 'Tý' || canChiYear.chi == 'Ngọ' || canChiYear.chi == 'Mão' || canChiYear.chi == 'Dậu') {
        phiTinh = 8;
      } else if (canChiYear.chi == 'Thìn' || canChiYear.chi == 'Tuất' || canChiYear.chi == 'Sửu' || canChiYear.chi == 'Mùi') {
        phiTinh = 5;
      } else {
        phiTinh = 2;
      }
      break;
    case "Tý":
      if (canChiYear.chi == 'Tý' || canChiYear.chi == 'Ngọ' || canChiYear.chi == 'Mão' || canChiYear.chi == 'Dậu') {
        phiTinh = 7;
      } else if (canChiYear.chi == 'Thìn' || canChiYear.chi == 'Tuất' || canChiYear.chi == 'Sửu' || canChiYear.chi == 'Mùi') {
        phiTinh = 4;
      } else {
        phiTinh = 1;
      }
      break;
    default:
      if (canChiYear.chi == 'Tý' || canChiYear.chi == 'Ngọ' || canChiYear.chi == 'Mão' || canChiYear.chi == 'Dậu') {
        phiTinh = 6;
      } else if (canChiYear.chi == 'Thìn' || canChiYear.chi == 'Tuất' || canChiYear.chi == 'Sửu' || canChiYear.chi == 'Mùi') {
        phiTinh = 3;
      } else {
        phiTinh = 9;
      }
      break;
  }

  if (phiTinh == 5) {
    let van = tinhVan(year);
    if (van % 2 == 0) {
      phiTinh = 8;
    } else {
      phiTinh = 2;
    }
  }
  return phiTinh;
}

function getListPhiTinhThuanNghich(numberPhitinh, don) {

  let result = [];
  let isDuongDong = (don == "Dương Độn") ? true : false;
  if (!isDuongDong) {
    let resultTem = [];
    let start = numberPhitinh - 1;
    if (start == 0) start = 9;
    resultTem.push(Math.round(start));
    for (i = 0; i < 8; i++) {
      let number = (start + phiTinhPresenter[i]) % 9;
      if (number == 0) number = 9;
      resultTem.push(number);
      start = number;
    }

    for (i = resultTem.length - 1; i >= 0; i--) {
      result.push(resultTem[i])
    }

  } else {
    let start = numberPhitinh - 1;
    if (start == 0) start = 9;
    result.push(Math.round(start));
    for (i = 0; i < 8; i++) {
      let number = (start + phiTinhPresenter[i]) % 9;
      if (number == 0) number = 9;
      result.push(Math.round(number));
      start = number;
    }
  }
  return result;
}

function yearLunarToCanChi(dd, mm, yy) {
  let lunar = new AmLich(dd, mm, yy);
  year = lunar.year;
  let num = year - 1900 + 36;
  return CanChi(CAN[num % 10], CHI[num % 12]);
}

function solarToCanChi(dd, mm, yy) {
  let lunar = new AmLich(dd, mm, yy);
  let day = lunar.days;
  let month = lunar.month;
  let year = lunar.year;

  let sum = (year - 1900) * 12 + month + 12;
  let cm = CanChi(CAN[sum % 10], CHI[sum % 12]);
  if (day >= lunar.t) {
    sum = (year - 1900) * 12 + month + 13;
    cm = CanChi(CAN[sum % 10], CHI[sum % 12]);
  }
  return cm;
}

/**
 * Cách tính: xác định số can chi ngày, tình Phi Tinh thuộc tiết khí nào để tím âm độn hay dương độn
 * tính thượng, trung, hạ rồi tra bảng
 *
 * p/s: Tính ký của số 5
 * = 2 nếu ngày thuộc dương độn
 * = 8 nếu ngày thuộc âm độn
 */

function nhatPhiTinh(dd, mm, yy) {

  let tuangiap_offet = { 'tuanGiap': '', 'offet': '' };

  let lunar = new AmLich(dd, mm, yy);
  let canchiDay = CanChi(lunar.days);
  //console.log(canchiDay);
  if (TuanGiapTy.includes(canchiDay)) {
    let index = TuanGiapTy.indexOf(canchiDay);
    tuangiap_offet = { 'tuanGiap': 'Giáp Tý', 'offet': index };
  } else if (TuanGiapTuat.includes(canchiDay)) {
    let index = TuanGiapTuat.indexOf(canchiDay);
    tuangiap_offet = { 'tuanGiap': 'Giáp Tuất', 'offet': index };
  } else if (TuanGiapThan.includes(canchiDay)) {
    let index = TuanGiapThan.indexOf(canchiDay);
    tuangiap_offet = { 'tuanGiap': 'Giáp Thân', 'offet': index };
  } else if (TuanGiapNgo.includes(canchiDay)) {
    let index = TuanGiapNgo.indexOf(canchiDay);
    tuangiap_offet = { 'tuanGiap': 'Giáp Ngọ', 'offet': index };
  } else if (TuanGiapThin.includes(canchiDay)) {
    let index = TuanGiapThin.indexOf(canchiDay);
    tuangiap_offet = { 'tuanGiap': 'Giáp Thìn', 'offet': index };
  } else {
    let index = TuanGiapDan.indexOf(canchiDay);
    tuangiap_offet = { 'tuanGiap': 'Giáp Dần', 'offet': index };
  }

  // console.log(tuangiap_offet);

  let tiet = TietKhi(yy, ((mm - 1) * 2));
  let khi = TietKhi(yy, ((mm - 1) * 2 + 1));
  let itiet = mm - 1;

  if (dd >= tiet && dd < khi) {
    tietkhi = TIET[itiet * 2];
  } else {
    tietkhi = TIET[itiet * 2 + 1];
  }

  //let itiet   = mm-1;
  //let tiet = TIET[itiet*2+1];

  let don_nguyen = { 'don': '', 'nguyen': '' };

  if (DuongDonThuongNguyen.includes(tietkhi)) {
    don_nguyen = { 'don': 'Dương Độn', 'nguyen': 'Thượng Nguyên' };
  } else if (DuongDonTrungNguyen.includes(tietkhi)) {
    don_nguyen = { 'don': 'Dương Độn', 'nguyen': 'Trung Nguyên' };
  } else if (DuongDonHaNguyen.includes(tietkhi)) {
    don_nguyen = { 'don': 'Dương Độn', 'nguyen': 'Hạ Nguyên' };
  } else if (AmDonThuongNguyen.includes(tietkhi)) {
    don_nguyen = { 'don': 'Âm Độn', 'nguyen': 'Thượng Nguyên' };
  } else if (AmDonTrungNguyen.includes(tietkhi)) {
    don_nguyen = { 'don': 'Âm Độn', 'nguyen': 'Trung Nguyên' };
  } else if (AmDonHaNguyen.includes(tietkhi)) {
    don_nguyen = { 'don': 'Âm Độn', 'nguyen': 'Hạ Nguyên' };
  } else {
    don_nguyen = { 'don': null, 'nguyen': null };
  }

  let don = don_nguyen.don;
  let isDuongDong = (don == "Dương Độn") ? true : false;

  if (tuangiap_offet.tuanGiap == 'Giáp Tý' && isDuongDong == true) {
    if (don_nguyen.nguyen == "Thượng Nguyên") {
      phiTinh = 1;
    } else if (don_nguyen.nguyen == "Trung Nguyên") {
      phiTinh = 7;
    } else {
      phiTinh = 4;
    }
  } else if (tuangiap_offet.tuanGiap == 'Giáp Tý') {
    if (don_nguyen.nguyen == "Thượng Nguyên") {
      phiTinh = 9;
    } else if (don_nguyen.nguyen == "Trung Nguyên") {
      phiTinh = 3;
    } else {
      phiTinh = 6;
    }
  } else if (tuangiap_offet.tuanGiap == 'Giáp Tuất' && isDuongDong == true) {
    if (don_nguyen.nguyen == "Thượng Nguyên") {
      phiTinh = 2;
    } else if (don_nguyen.nguyen == "Trung Nguyên") {
      phiTinh = 8;
    } else {
      phiTinh = 5;
    }
  } else if (tuangiap_offet.tuanGiap == 'Giáp Tuất') {
    if (don_nguyen.nguyen == "Thượng Nguyên") {
      phiTinh = 8;
    } else if (don_nguyen.nguyen == "Trung Nguyên") {
      phiTinh = 2;
    } else {
      phiTinh = 5;
    }
  } else if (tuangiap_offet.tuanGiap == 'Giáp Thân' && isDuongDong == true) {
    if (don_nguyen.nguyen == "Thượng Nguyên") {
      phiTinh = 3;
    } else if (don_nguyen.nguyen == "Trung Nguyên") {
      phiTinh = 9;
    } else {
      phiTinh = 6;
    }
  } else if (tuangiap_offet.tuanGiap == 'Giáp Thân') {
    if (don_nguyen.nguyen == "Thượng Nguyên") {
      phiTinh = 7;
    } else if (don_nguyen.nguyen == "Trung Nguyên") {
      phiTinh = 1;
    } else {
      phiTinh = 4;
    }
  } else if (tuangiap_offet.tuanGiap == 'Giáp Ngọ' && isDuongDong == true) {
    if (don_nguyen.nguyen == "Thượng Nguyên") {
      phiTinh = 4;
    } else if (don_nguyen.nguyen == "Trung Nguyên") {
      phiTinh = 1;
    } else {
      phiTinh = 7;
    }
  } else if (tuangiap_offet.tuanGiap == 'Giáp Ngọ') {
    if (don_nguyen.nguyen == "Thượng Nguyên") {
      phiTinh = 6;
    } else if (don_nguyen.nguyen == "Trung Nguyên") {
      phiTinh = 9;
    } else {
      phiTinh = 3;
    }
  } else if (tuangiap_offet.tuanGiap == 'Giáp Thìn' && isDuongDong == true) {
    if (don_nguyen.nguyen == "Thượng Nguyên") {
      phiTinh = 5;
    } else if (don_nguyen.nguyen == "Trung Nguyên") {
      phiTinh = 2;
    } else {
      phiTinh = 8;
    }
  } else if (tuangiap_offet.tuanGiap == 'Giáp Thìn') {
    if (don_nguyen.nguyen == "Thượng Nguyên") {
      phiTinh = 5;
    } else if (don_nguyen.nguyen == "Trung Nguyên") {
      phiTinh = 8;
    } else {
      phiTinh = 2;
    }
  } else {
    if (isDuongDong) {
      if (don_nguyen.nguyen == "Thượng Nguyên") {
        phiTinh = 6;
      } else if (don_nguyen.nguyen == "Trung Nguyên") {
        phiTinh = 3;
      } else {
        phiTinh = 9;
      }
    } else {
      if (don_nguyen.nguyen == "Thượng Nguyên") {
        phiTinh = 4;
      } else if (don_nguyen.nguyen == "Trung Nguyên") {
        phiTinh = 7;
      } else {
        phiTinh = 1;
      }
    }
  }

  let i = 0
  while (i < tuangiap_offet.offet) {
    if (isDuongDong) {
      if (phiTinh == 9) phiTinh = 0;
      phiTinh += 1;
    } else {
      if (phiTinh == 1) phiTinh = 10;
      phiTinh -= 1;
    }
    i++;
  }

  return nhatPT_Don = { 'nhatPT': phiTinh, 'don': don_nguyen.don };
}

function thoiPhiTinh(dd, mm, yy, indexOfHou, don) {
  let lunar = new AmLich(dd, mm, yy);
  //let canchiDay = CanChi(lunar.days);
  //let can = canVi(ThienCan(lunar.days));
  //let indexHour   = getIndexHour(hou);
  let indexHour = indexOfHou;
  let chi_gio = CHI[indexHour];
  //let CanGio = ThoiCan(CAN[can], indexHour);
  //let canchi = CanGio+' '+CHI[indexHour];

  //val (_, chiHour) = it.getCanChiHour(lunar.can)
  // val offset = CHI.indexOf(chiHour)

  let offset = indexHour;
  let isDuongDong = (don == "Dương Độn") ? true : false;

  if (isDuongDong == true) {
    if (chi_gio == "Tý" || chi_gio == "Ngọ" || chi_gio == "Mão" || chi_gio == "Dậu") {
      phiTinh = 1;
    } else if (chi_gio == "Thìn" || chi_gio == "Tuất" || chi_gio == "Sửu" || chi_gio == "Mùi") {
      phiTinh = 4;
    } else {
      phiTinh = 7;
    }
  } else {
    if (chi_gio == "Tý" || chi_gio == "Ngọ" || chi_gio == "Mão" || chi_gio == "Dậu") {
      phiTinh = 9;
    } else if (chi_gio == "Thìn" || chi_gio == "Tuất" || chi_gio == "Sửu" || chi_gio == "Mùi") {
      phiTinh = 6;
    } else {
      phiTinh = 3;
    }
  }

  let i = 0
  while (i < offset) {
    if (isDuongDong) {
      if (phiTinh == 9) phiTinh = 0;
      phiTinh += 1;
    } else {
      if (phiTinh == 1) phiTinh = 10;
      phiTinh -= 1;
    }
    i++;
  }

  if (phiTinh == 0) phiTinh = 9;
  return phiTinh;
}