//------------------------------------------------------------------

let i_day = 05;
let i_mon = 01;
let i_year = 2022;
let ihou = 13;
let imin = 16;

let lunar = new AmLich(i_day, i_mon, i_year);
let iTruc = TrucKien(1, i_mon, i_year);
let iTinh = Tinh28Tu(i_year, i_mon);
let C_H = [0, 0, 1, 1, 0, 1, 1, 0, 1, 0, 0, 1, 0, 0, 0, 1, 0, 1, 1, 0, 0, 1, 0, 1, 1, 1, 0, 0];
let cY = CanChiCL(lunar.year - 1900 + 36);
let nY = CanChiNapAm(cY);
let cM = CanChiCL((i_year - 1900) * 12 + (i_mon - 1) + 12);

if (i_day >= lunar.t) cM = CanChiCL((i_year - 1900) * 12 + (i_mon - 1) + 13);

let nM = CanChiNapAm(cM);
let cD = CanChiCL(lunar.days);
let itiet = i_mon - 1;

let can = canVi(ThienCan(lunar.days));
let indexHour = getIndexHour(ihou);
let CanGio = ThoiCanCL(CAN[can], indexHour);
let canchi = CanGio + ' ' + CHI_CL[indexHour];

let tiet = TietKhi(2022, (0));
let khi = TietKhi(2022, (1));
if (i_day >= tiet && i_day < khi) {
  tietkhi = TIET[itiet * 2];
} else {
  tietkhi = TIET[itiet * 2 + 1];
}
let thangam = lunarMonthVietnamese();
// FILL TOP
$('.solar_month_year').html('Tháng ' + i_mon + ' năm ' + i_year);
$('.solar_day').html(i_day);
$('.lunar_day_date').html(lunar.day);
$('.lunar_date_text').html('Tháng ' + thangam[lunar.month - 1] + ' <br> Tiết ' + tietkhi);
$('.lunar_year_txt').html('<span>' + cY + '</span>');
$('.lunar_month_txt').html('<span>' + cM + '</span>');
$('.lunar_date_txt').html('<span>' + cD + '</span>');
$('.lunar_time_txt').html('<span>' + canchi + '</span>');
//-----------------------------------------------------------------

let lunar = new AmLich(i_day, i_mon, i_year);
let iTruc = TrucKien(1, i_mon, i_year);
let iTinh = Tinh28Tu(i_year, i_mon);
let C_H = [0, 0, 1, 1, 0, 1, 1, 0, 1, 0, 0, 1, 0, 0, 0, 1, 0, 1, 1, 0, 0, 1, 0, 1, 1, 1, 0, 0];
let cY = CanChi(lunar.year - 1900 + 36);
let nY = CanChiNapAm(cY);
let cM = CanChi((i_year - 1900) * 12 + (i_mon - 1) + 12);

if (i_day >= lunar.t) cM = CanChi((i_year - 1900) * 12 + (i_mon - 1) + 13);

let nM = CanChiNapAm(cM);
let cD = CanChi(lunar.days);
let nD = CanChiNapAm(cD);
let thang = lunar.month + ' ' + (lunar.full ? 'đủ' : 'thiếu');
let s = '';
let itiet = i_mon - 1;

let can = canVi(ThienCan(lunar.days));
let indexHour = getIndexHour(ihou);
let CanGio = ThoiCan(CAN[can], indexHour);
let canchi = CanGio + ' ' + CHI[indexHour];


// FILL NGU HANH
// Luận Can Chi của ngày
// tinh cat hung
let can = canVi(ThienCan(lunar.days));
let chi = chiVi(DiaChi(lunar.days));
let ss = 'Ngày: <b>' + CAN[can] + ' ' + CHI[chi] + '</b>';
cc = soCanChiVi(can, chi)
switch (cc) {
  case 0: ss += '<lỗi kỹ thuật!>'; break;
  case 1: ss += ', tức Can Chi tương đồng (' + ChiHanh_CL[chi] + '), là ngày cát.'; break;
  case 2: ss += ', tức Can sinh Chi ( ' + CanHanh_CL[can] + ', ' + ChiHanh_CL[chi] + ' ), là ngày cát (bảo nhật).'; break;
  case 3: ss += ', tức Chi sinh Can ( ' + ChiHanh_CL[chi] + ', ' + CanHanh_CL[can] + ' ), là ngày cát (nghĩa mật).'; break;
  case 4: ss += ', tức Can khắc Chi ( ' + CanHanh_CL[can] + ', ' + ChiHanh_CL[chi] + ' ), là ngày cát trung bình (chế nhật).'; break;
  case 5: ss += ', tức Chi khắc Can ( ' + ChiHanh_CL[chi] + ', ' + CanHanh_CL[can] + ' ), là ngày hung (phạt nhật).'; break;
}
// tinh nap am
let na = napAmVi(can, chi);
let kt = napAmKiTuoi(na);
let HK = napAmHanhKhac(can, chi);
let cc;
let kytuoi = '';
for (i = 0; i < kt.length; i++) {
  cc = napAmCanChi(kt[i], CAN[can]);
  kytuoi += CAN[cc[0]] + " " + CHI[cc[1]];
  kytuoi += ((i + 1) == kt.length ? '' : ', ');
}
// tinh ngu hanh
let nguhanh = 'Ngày thuộc hành ' + HANH_CL[HK[0]] + ' khắc hành ' + HANH_CL[HK[1]] + ', đặc biệt tuổi: ';
let kt = napAmHop(na);
for (i = 0; i < kt.length; i++) {
  cc = napAmCanChi(kt[i], CAN[can]);
  nguhanh += CAN[cc[0]] + " " + CHI[cc[1]];
  nguhanh += ((i + 1) == kt.length ? ' ' : ', ');
}
if (i == 1) nguhanh += ' nhờ ' + HANH_CL[HK[0]] + ' <font color=red>khắc</font> mà được lợi.'
else nguhanh += 'thuộc hành ' + HANH_CL[HK[1]] + ' không sợ ' + HANH_CL[HK[0]] + '.';
// tinh hop tuoi
let hop = '';
let h3 = chi3HopVi(chi);
hop += 'Ngày <b>' + CHI[chi] + '</b> lục hợp <b>' + CHI[chiViHop(chi)] + '</b>, tam hợp <b>' + CHI[h3[0]] + '</b> và <b>' + CHI[h3[1]] + '</b> thành ' + HANH_CL[h3[2]] + ' cục ';

// tinh khac tuoi
let khac = '';
let KT = [];
KT.push('xung <b>' + xungTuoi(lunar.days) + '</b>');
let hinh = tamHinh(lunar.days);
if (hinh != -1) KT.push('hình ' + CHI[hinh]);
let hinh6 = lucHinh(lunar.days);
if (hinh6 != -1 && hinh != hinh6) KT.push('hình <b>' + CHI[hinh6] + '</b>');
KT.push('hại <b>' + lucHai(lunar.days) + '</b>');
let pha = tuongPha(lunar.days);
if (pha != -1) KT.push('phá <b>' + CHI[pha] + '</b>');
KT.push('tuyệt <b>' + tuTuyet(lunar.days) + '</b>');
for (i = 0; i < KT.length; i++) // Kị tuổi
  khac += KT[i] + ((i + 1) < KT.length ? ', ' : '. ');
// tinh truc tu
let tructu = '';
i = i_day - 1;
tructu = 'Ngày có trực: <b>' + TRUC12[iTruc[i]] + '</b> và Sao: <b>' + TINH28[iTinh[i]] + '</b> (' + (C_H[iTinh[i]] ? 'cát' : 'hung') + ') trong bộ Nhị Thập Bát Tú';
//------------------

// tính cát thần
let C2 = [];
let H2 = [];
let than = thuCatThan(lunar, iTruc[i_day - 1]);
let catthan = '';
if (than.length) {
  than.sort();
  for (i = 0; i < than.length; i++) {
    if (iCatNhat2(than[i]) == '*')
      catthan = `${catthan} ${LC1(than[i])} ${(i + 1) < than.length ? ', ' : '.'}`;
    else
      catthan = `${catthan} ${LC2(than[i])}${(i + 1) < than.length ? ', ' : '.'}`;

    let c_su = iCatNhat3(than[i]);
    if (c_su.length) {
      C2 = countTag(C2, c_su);
    }
  }
  for (i = 0; i < than.length; i++) than.pop();
}
// tính Nghi -> các việc nên làm
let nghiKiSu = iTrucNghiKi(TRUC12[iTruc[i]]);

let nghiSu = '';
let kiSu = '';
if (nghiKiSu != '') {
  if (nghiKiSu.match(/^(.+)(\;\s)(.+)$/)) {
    nghiSu = (RegExp.$1);
    kiSu = (RegExp.$3);
  }
}
if (nghiSu.length) {
  //CS = storeIt(CS, nghiSu);
  C2 = countTag(C2, nghiSu);
}

// tính hung thần
than = thuHungThan(lunar, iTruc[i_day - 1]);
if (than.length) {
  than.sort();
  hungthan = '';
  for (i = 0; i < than.length; i++) {
    if (iHungNhat2(than[i]) == '*')
      hungthan += LH1(than[i]) + ((i + 1) < than.length ? ', ' : '.');
    else
      hungthan += LH2(than[i]) + ((i + 1) < than.length ? ', ' : '.');
    let h_su = iHungNhat3(than[i]);
    if (h_su.length) {
      H2 = countTag(H2, h_su);
    }
  }
  for (i = 0; i < than.length; i++) than.pop();
}

if (kiSu.length) {
  //HS = storeIt(HS, kiSu);
  H2 = countTag(H2, kiSu);
}

compareTag(C2, H2);
nghiSu = ''
nghiSu = tag2Str(C2, 'bách sự nghi dụng');
//console.log(nghiSu);

kiSu = ''
kiSu = tag2Str(H2, 'bách sự bất nghi');

$('.hiepky_nguhanh .cathung').html(ss);
$('.hiepky_nguhanh .napam').html(napAm5Hanh_CL[na] + ' kị tuổi ' + kytuoi);
$('.hiepky_nguhanh .nguhanh').html(nguhanh);
$('.hiepky_nguhanh .hop').html(hop);
$('.hiepky_nguhanh .khac').html(khac);
$('.hiepky_nguhanh .tructu').html(tructu);

$('.hiepky_others .catthan').html(catthan);
$('.hiepky_others .nghi').html(nghiSu);
$('.hiepky_others .hungthan').html(hungthan);
$('.hiepky_others .ky').html(kiSu);

// GIO XUAT HANH
let gioXuatHanh = gioXuatHanh(lunar);
$('.luunien').html(gioXuatHanh[1]);
$('.tochy').html(gioXuatHanh[2]);
$('.xichkhau').html(gioXuatHanh[3]);
$('.daian').html(gioXuatHanh[0]);
$('.khongvong').html(gioXuatHanh[5]);
$('.tieucat').html(gioXuatHanh[4]);
//--------------------------------------------------

