// AmLich
// https://lichdungsu.com/
//
import cdata from './data';
const { CAN, CHI, TIET24, can12, can12_CL, can24, can24_CL, can36, can36_CL, can48, can48_CL, can64, can64_CL, AM_LICH, } = cdata;
//***************************************************************************** 
//                                   Nhật kì tư liệu 
//*****************************************************************************

//== y là năm Âm Lịch
function lunarYearDays(y) {
  let i, sum = 348;
  // console.log({ CAN }); return '';
  for (i = 0x8000; i > 0x8; i >>= 1) sum += (AM_LICH[y - 1900] & i) ? 1 : 0;
  return (sum + leapDays(y));
}

//== y là năm Âm Lịch, trở về tháng 29 hay 30 ngày
function leapDays(y) {
  if (leapMonth(y)) return ((AM_LICH[y - 1900] & 0x10000) ? 30 : 29);
  else return (0);
}

//== y là năm Âm Lịch
function leapMonth(y) {
  return (AM_LICH[y - 1900] & 0xf);
}

//== y là năm Âm Lịch, m là tháng Âm Lịch
function monthDays(y, m) {
  return ((AM_LICH[y - 1900] & (0x10000 >> m)) ? 30 : 29);
}

//== Input Solar Date Format; return Lunar Date Object
function LunarDate(dayy, monthh, yearr) {
  if (yearr < 1900) yearr = 1900;
  let i, leap = 0, temp = 0;
  let offset = (Date.UTC(yearr, monthh - 1, dayy) - Date.UTC(1900, 0, 31)) / 86400000;
  let dd = offset + 40; // The total days in a cycle
  let mm = 14; // The total months in a cycle
  for (i = 1900; i < 2100 && offset > 0; i++) {
    temp = lunarYearDays(i);
    offset -= temp;
    mm += 12;
  }
  if (offset < 0) {
    offset += temp; i--;
    mm -= 12;
  }
  let year = i;  // The total years in a cycle that starts since 1864
  let yy = i - 1864;
  leap = leapMonth(i);
  let isLeap = false;
  for (i = 1; i < 13 && offset > 0; i++) {
    if (leap > 0 && i == (leap + 1) && isLeap == false) {
      --i; isLeap = true; temp = leapDays(year);
    }
    else {
      temp = monthDays(year, i);
    }
    if (isLeap == true && i == (leap + 1)) isLeap = false;
    offset -= temp;
    if (isLeap == false) mm++;
  }
  if (offset == 0 && leap > 0 && i == leap + 1) {
    if (isLeap)
      isLeap = false;
    else {
      isLeap = true; --i;
      --mm;
    }
  }
  if (offset < 0) {
    offset += temp; --i;
    --mm;
  }
  let day = offset + 1;
  let month = i;

  return {
    dd, mm, year, yy, isLeap, day, month,
  }
}

function TueCanVi(lunaryear) {
  return (lunaryear + 6) % 10;
}

function TueChiVi(lunaryear) {
  return (lunaryear + 8) % 12;
}

// Lấy can giờ, nhập vào can ngày và giờ (0-11)
function ThoiCan(NhatCan, gio) {
  if (gio >= 12) gio -= 12;
  if ((NhatCan.charAt(0) == 'G') || (NhatCan.charAt(0) == 'K'))
    return can12[gio];
  else if ((NhatCan.charAt(0) == 'Ấ') || (NhatCan.charAt(0) == 'C'))
    return can24[gio];
  else if ((NhatCan.charAt(0) == 'B') || (NhatCan.charAt(0) == 'T'))
    return can36[gio];
  else if ((NhatCan.charAt(0) == 'Đ') || (NhatCan.charAt(0) == 'N'))
    return can48[gio];
  else if ((NhatCan.charAt(0) == 'M') || (NhatCan.charAt(0) == 'Q'))
    return can64[gio];
}

// Lấy can giờ, nhập vào can ngày và giờ (0-11)
function ThoiCanCL(NhatCan, gio) {
  if (gio >= 12) gio -= 12;
  if ((NhatCan.charAt(0) == 'G') || (NhatCan.charAt(0) == 'K'))
    return can12_CL[gio];
  else if ((NhatCan.charAt(0) == 'Ấ') || (NhatCan.charAt(0) == 'C'))
    return can24_CL[gio];
  else if ((NhatCan.charAt(0) == 'B') || (NhatCan.charAt(0) == 'T'))
    return can36_CL[gio];
  else if ((NhatCan.charAt(0) == 'Đ') || (NhatCan.charAt(0) == 'N'))
    return can48_CL[gio];
  else if ((NhatCan.charAt(0) == 'M') || (NhatCan.charAt(0) == 'Q'))
    return can64_CL[gio];
}

// Lấy can tháng, nhập vào can năm và tháng (0-11)
function NguyetCan(TueCan, thang) {
  if (thang >= 12) thang -= 12;
  if ((TueCan.charAt(0) == 'G') || (TueCan.charAt(0) == 'K'))
    return can24[thang];
  else if ((TueCan.charAt(0) == 'Ấ') || (TueCan.charAt(0) == 'C'))
    return can36[thang];
  else if ((TueCan.charAt(0) == 'B') || (TueCan.charAt(0) == 'T'))
    return can48[thang];
  else if ((TueCan.charAt(0) == 'Đ') || (TueCan.charAt(0) == 'N'))
    return can64[thang];
  else if ((TueCan.charAt(0) == 'M') || (TueCan.charAt(0) == 'Q'))
    return can12[thang];
}

function TueCan(lunaryear) {
  return CAN[TueCanVi(lunaryear)];
}

function TueChi(lunaryear) {
  return CHI[TueChiVi(lunaryear)];
}

//== Nhập tổng số ngày từ AL (al.dd), phản hồi can Giáp nếu CanVi là 0
function ThienCan(num) {
  return (CAN[num % 10]);
}

//== Nhập tổng số ngày từ AL (al.dd), phản hồi chi Tý nếu ChiVi là 0
function DiaChi(num) {
  return (CHI[num % 12]);
}

function canVi(can) {
  let i = 0;
  for (i = 0; i < CAN.length; i++)
    if (can == CAN[i]) break;
  return i;
}

function chiVi(chi) {
  let i;
  for (i = 0; i < CHI.length; i++)
    if (chi == CHI[i]) break;
  return i;
}

//== y là năm, n là số thứ tự (0-23) để lấy Tiết
function TietKhi(y, n) {
  if (y < 1900) y = 1900;
  // else if (y > 2100) y = 2100;
  if (n < 0) n = 0;
  else if (n > 23) n = 23;
  let offDate = new Date((31556925974.7 * (y - 1900) + TIET24[n] * 60000) + Date.UTC(1900, 0, 6, 2, 5));
  return offDate.getUTCDate();
}

// year là năm Dương Lịch
function isLeapYear(year) {
  return ((0 == (year % 4)) && ((0 != (year % 100)) || (0 == (year % 400))));
  // is it leap year ? returns a boolean
  // ie, if the year divides by 4, but not by 100 except when it divides by
  // 400, it is leap year
}

// Tổng số ngày. mon [1...12]
function TongSoNgay(year, mon) {
  let mdays = new Array(31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31);
  let nd = mdays[mon - 1];
  if (mon == 2 && isLeapYear(year)) nd++;
  return nd;
}

// lấy Trực (Trực Kiến): dd/mm/yy là ngày Dương Lịch
function TrucKien(dd, mm, yy) {
  // let amLich = LunarDate(dd, mm, yy);
  let tt = TietKhi(yy, (mm - 1) * 2), i;
  let oTiet = LunarDate(tt, mm, yy); // Tiết lệnh
  let tiet = mm - 1;
  if (tiet == 0) tiet = 12;
  let kien = (tiet + 1) % 12; // Trực "Kiến" tùy theo mỗi tiết, tháng 1 "Kiến" tại ngày Dần
  // let dd = 0, i = 0;
  let oTruc = []; // Vector: Trực trong 1 tháng DL

  let T = tiet * 2;
  if (T >= 24) T = 0;

  for (i = 0; i < CHI.length; i++) {
    dd = oTiet.dd + i;
    if (DiaChi(dd) == CHI[kien]) break;
  }
  if (i >= CHI.length) return "";

  let k, n, d = tt - 1;
  for (k = 1; k < tt; k++) {
    n = i + (d - k);
    if (n >= 12) n -= 12;
    oTruc.push((12 - n) % 12);
  }
  let dm = TongSoNgay(yy, mm) - d;
  for (k = 0; k < dm; k++)
    oTruc.push(((12 - i) + k) % 12);
  return oTruc;
}

// lấy Nhị Thập Bát Tú cho nguyên tháng dự muốn
function Tinh28Tu(yy, mm) {
  let amLich = LunarDate(1, mm, yy);
  let dm = TongSoNgay(yy, mm);
  let oTu = []; // 28 Tú
  for (let i = 0; i < dm; i++)
    oTu.push(((amLich.dd + i) + 12) % 28);
  return oTu;
}


// return T (1...12)
function layTiet(yy, mm, dd) // yy & mm: DL mm (1..12), dd (1..31)
{
  let T = 0;
  let tk = (mm - 1) * 2;
  let x = TietKhi(yy, tk);
  if (tk == 0) tk = 24;
  if (dd < x) T = (tk / 2) - 1;
  else T = (tk / 2);
  if (T == 0) T = 12;
  return T;
}

// return T (1...12)
function khoiTiet(yy, mm) // yy & mm: DL mm (1..12)
{
  let tk = (mm - 1) * 2;
  let x = TietKhi(yy, tk);
  return x;
}

// return T (1...12)
function tietHau(yy, mm, dd) // yy & mm: DL mm (1..12), dd (1..31)
{
  let T = 0;
  let tk = (mm - 1) * 2;
  let x = TietKhi(yy, tk);
  if (tk == 0) tk = 24;
  if (dd < x) T = (tk / 2) - 1;
  else T = (tk / 2);
  if (x == dd) T--;
  if (T == 0) T = 12;
  return T;
}

// return T (1...12)
function khiHau(yy, mm, dd) // yy & mm: DL mm (1..12), dd (1..31)
{
  let T = 0;
  let tk = (mm - 1) * 2 + 1;
  const x = TietKhi(yy, tk);
  if (tk == 1) tk = 25;
  if (dd < x) T = ((tk - 1) / 2) - 1;
  else T = ((tk - 1) / 2);
  if (x == dd) T--;
  if (T <= 0) T = 12;
  return T;
}

function ngayTietHau(yy, mm, dd) // yy & mm: DL mm (1..12), dd (1..31)
{
  let y = yy;
  let m = mm;
  let n = khoiTiet(y, m);
  if (n >= dd) { // tiết hậu
    if (m == 1) { m = 12; y--; }
    else m--;
    n = khoiTiet(y, m);
  }
  let t = Date.UTC(y, m - 1, 1, 0, 0, 0, 0) / 86400000 + 25567 + 10;
  return (t + n);
}

function ngayKhoiTiet(yy, mm, dd) // yy & mm: DL mm (1..12), dd (1..31)
{
  let y = yy;
  let m = mm;
  let n = khoiTiet(y, m);
  if (n > dd) {
    if (m == 1) { m = 12; y--; }
    else m--;
    n = khoiTiet(y, m);
  }
  let t = Date.UTC(y, m - 1, 1, 0, 0, 0, 0) / 86400000 + 25567 + 10;
  return (t + n - 1);
}

// return T (0...3)
function lay4Thoi(yy, mm, dd) // yy & mm: DL mm (1..12), dd (1..31)
{
  let x, T = 0;

  if (mm == 2) {
    x = TietKhi(yy, 2); // Lập Xuân
    if (dd < x) T = 3;
    else T = 0;
  }
  else if (mm == 3 || mm == 4) // Xuân
    T = 0;
  else if (mm == 5) {
    x = TietKhi(yy, 8); // Lập Hạ
    if (dd < x) T = 0;
    else T = 1;
  }
  else if (mm == 6 || mm == 7) // Hạ
    T = 1;
  else if (mm == 8) {
    x = TietKhi(yy, 14); // Lập Thu
    if (dd < x) T = 1;
    else T = 2;
  }
  else if (mm == 9 || mm == 10) // Thu
    T = 2;
  else if (mm == 11) {
    x = TietKhi(yy, 20); // Lập Đông
    if (dd < x) T = 2;
    else T = 3;
  }
  else if (mm == 1 || mm == 12) // Đông
    T = 3;

  return T;
}


// AmLich
export default {
  LunarDate, TueCanVi, TueChiVi,
  ThoiCan, ThoiCanCL,
  NguyetCan, TueCan, TueChi,
  ThienCan, DiaChi,
  canVi, chiVi,
  TietKhi, TongSoNgay, TrucKien, Tinh28Tu,
  monthDays, leapMonth, 
  layTiet, khoiTiet, khiHau, tietHau, ngayKhoiTiet, ngayTietHau, lay4Thoi,

}