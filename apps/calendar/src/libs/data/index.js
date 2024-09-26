import I_CAT_NHAT from '~/libs/data/catNhat.json';
import I_HUNG_NHAT from '~/libs/data/hungNhat.json';
import I_12_TRUC from '~/libs/data/12Truc.json';
import I_CAT_THOI from '~/libs/data/catThoi.json';
import I_HUNG_THOI from '~/libs/data/hungThoi.json';
import I_SU from '~/libs/data/iSU.json';

const AM_LICH = [
  0x04bd8, 0x04ae0, 0x0a570, 0x054d5, 0x0d260, 0x0d950, 0x16554, 0x056a0, 0x09ad0, 0x055d2,
  0x04ae0, 0x0a5b6, 0x0a4d0, 0x0d250, 0x1d255, 0x0b540, 0x0d6a0, 0x0ada2, 0x095b0, 0x14977,
  0x04970, 0x0a4b0, 0x0b4b5, 0x06a50, 0x06d40, 0x1ab54, 0x02b60, 0x09570, 0x052f2, 0x04970,
  0x06566, 0x0d4a0, 0x0ea50, 0x06e95, 0x05ad0, 0x02b60, 0x186e3, 0x092e0, 0x1c8d7, 0x0c950,
  0x0d4a0, 0x1d8a6, 0x0b550, 0x056a0, 0x1a5b4, 0x025d0, 0x092d0, 0x0d2b2, 0x0a950, 0x0b557,
  0x06ca0, 0x0b550, 0x15355, 0x04da0, 0x0a5d0, 0x14573, 0x052b0, 0x0a9a8, 0x0e950, 0x06aa0,
  0x0aea6, 0x0ab50, 0x04b60, 0x0aae4, 0x0a570, 0x05260, 0x0f263, 0x0d950, 0x05b57, 0x056a0,
  0x096d0, 0x04dd5, 0x04ad0, 0x0a4d0, 0x0d4d4, 0x0d250, 0x0d558, 0x0b540, 0x0b5a0, 0x195a6,
  0x095b0, 0x049b0, 0x0a974, 0x0a4b0, 0x0b27a, 0x06a50, 0x06d40, 0x0af46, 0x0ab60, 0x09570,
  0x04af5, 0x04970, 0x064b0, 0x074a3, 0x0ea50, 0x06b58, 0x055c0, 0x0ab60, 0x096d5, 0x092e0,
  0x0c960, 0x0d954, 0x0d4a0, 0x0da50, 0x07552, 0x056a0, 0x0abb7, 0x025d0, 0x092d0, 0x0cab5,
  0x0a950, 0x0b4a0, 0x0baa4, 0x0ad50, 0x055d9, 0x04ba0, 0x0a5b0, 0x15176, 0x052b0, 0x0a930,
  0x07954, 0x06aa0, 0x0ad50, 0x05b52, 0x04b60, 0x0a6e6, 0x0a4e0, 0x0d260, 0x0ea65, 0x0d530,
  0x05aa0, 0x076a3, 0x096d0, 0x04bd7, 0x04ad0, 0x0a4d0, 0x1d0b6, 0x0d250, 0x0d520, 0x0dd45,
  0x0b5a0, 0x056d0, 0x055b2, 0x049b0, 0x0a577, 0x0a4b0, 0x0aa50, 0x1b255, 0x06d20, 0x0ada0,
  0x04b63, 0x0937f, 0x049f8, 0x04970, 0x064b0, 0x068a6, 0x0ea5f, 0x06b20, 0x0a6c4, 0x0aaef,
  0x092e0, 0x0d2e3, 0x0c960, 0x0d557, 0x0d4a0, 0x0da50, 0x05d55, 0x056a0, 0x0a6d0, 0x055d4,
  0x052d0, 0x0a9b8, 0x0a950, 0x0b4a0, 0x0b6a6, 0x0ad50, 0x055a0, 0x0aba4, 0x0a5b0, 0x052b0,
  0x0b273, 0x06930, 0x07337, 0x06aa0, 0x0ad50, 0x04b55, 0x04b6f, 0x0a570, 0x054e4, 0x0d260,
  0x0e968, 0x0d520, 0x0daa0, 0x06aa6, 0x056df, 0x04ae0, 0x0a9d4, 0x0a4d0, 0x0d150, 0x0f252,
  0x0d520
];
const TUAN = ["Chủ Nhật", "Thứ Hai", "Thứ Ba", "Thứ Tư", "Thứ Năm", "Thứ Sáu", "Thứ Bảy"];
const CAN = ["Giáp", "Ất", "Bính", "Đinh", "Mậu", "Kỷ", "Canh", "Tân", "Nhâm", "Quý"];
const CHI = ["Tý", "Sửu", "Dần", "Mão", "Thìn", "Tị", "Ngọ", "Mùi", "Thân", "Dậu", "Tuất", "Hợi"];
const CHI_GIO = ["23h-1h", "1h-3h", "3h-5h", "5h-7h", "7h-9h", "9h-11h", "11h-13h", "13h-15h", "15h-17h", "17h-19h", "19h-21h", "21h-23h"];
const THANG = ["Giêng", "Hai", "Ba", "Tư", "Năm", "Sáu", "Bảy", "Tám", "Chín", "Mười", "Mười một", "Chạp"];
const GIO_HD = ["110100101100", "001101001011", "110011010010", "101100110100", "001011001101", "010010110011"];
const TIET_KHI = ["Xuân phân", "Thanh minh", "Cốc vũ", "Lập hạ", "Tiểu mãn", "Mang chủng", "Hạ chí", "Tiểu thử",
  "Ðại thử", "Lập thu", "Xử thử", "Bạch lộ", "Thu phân", "Hàn lộ", "Sương giáng", "Lập đông",
  "Tiểu tuyết", "Ðại tuyết", "Đông chí", "Tiểu hàn", "Đại hàn", "Lập xuân", "Vũ Thủy", "Kinh trập"];
const TIET = ["Tiểu Hàn", "Đại Hàn", "Lập Xuân", "Vũ Thủy", "Kinh Trập", "Xuân Phân", "Thanh Minh", "Cốc Vũ",
  "Lập Hạ", "Tiểu Mãn", "Mang Chủng", "Hạ Chí", "Tiểu Thử", "Đại Thử", "Lập Thu", "Xử Thử",
  "Bạch Lộ", "Thu Phân", "Hàn Lộ", "Sương Giáng", "Lập Đông", "Tiểu Tuyết", "Đại Tuyết", "Đông Chí"];
const TIET24 = [0, 21208, 42467, 63836, 85337, 107014, 128867, 150921, 173149, 195551, 218072, 240693, 263343, 285989, 308563, 331033, 353350, 375494, 397447, 419210, 440795, 462224, 483532, 504758];
const C_H = [0, 0, 1, 1, 0, 1, 1, 0, 1, 0, 0, 1, 0, 0, 0, 1, 0, 1, 1, 0, 0, 1, 0, 1, 1, 1, 0, 0];
const TRUC12 = ["Kiến", "Trừ", "Mãn", "Bình", "Định", "Chấp", "Phá", "Nguy", "Thành", "Thu", "Khai", "Bế"];

const TINH28 = ["Hư", "Nguy", "Thất", "Bích", "Khuê", "Lâu", "Vị", "Mão", "Tất", "Chủy", "Sâm", "Tỉnh", "Quỷ", "Liễu",
  "Tinh", "Trương", "Dực", "Chẩn", "Giác", "Cang", "Đê", "Phòng", "Tâm", "Vĩ", "Cơ", "Đẩu", "Ngưu", "Nữ"];

// Năm Mậu Quý khởi tháng, ngày Giáp Kỷ khởi giờ
const can12 = ["Giáp", "Ất", "Bính", "Đinh", "Mậu", "Kỷ", "Canh", "Tân", "Nhâm", "Quý", "Giáp", "Ất"];
const can12_CL = [...can12];
// Năm Giáp Kỷ khởi tháng, ngày Ất Canh khởi giờ
const can24 = ["Bính", "Đinh", "Mậu", "Kỷ", "Canh", "Tân", "Nhâm", "Quý", "Giáp", "Ất", "Bính", "Đinh"];
const can24_CL = [...can24];
// Năm Ất Canh khởi tháng, ngày Bính Tân khởi giờ
const can36 = ["Mậu", "Kỷ", "Canh", "Tân", "Nhâm", "Quý", "Giáp", "Ất", "Bính", "Đinh", "Mậu", "Kỷ"];
const can36_CL = [...can36];
// Năm Bính Tân khởi tháng, ngày Đinh Nhâm khởi giờ
const can48 = ["Canh", "Tân", "Nhâm", "Quý", "Giáp", "Ất", "Bính", "Đinh", "Mậu", "Kỷ", "Canh", "Tân"];
const can48_CL = can48;
// Năm Đinh Nhâm khởi tháng, ngày Mậu Quý khởi giờ
const can64 = ["Nhâm", "Quý", "Giáp", "Ất", "Bính", "Đinh", "Mậu", "Kỷ", "Canh", "Tân", "Nhâm", "Quý"];
const can64_CL = can64;


const CAN_HANH = ["Mộc", "Mộc", "Hỏa", "Hỏa", "Thổ", "Thổ", "Kim", "Kim", "Thủy", "Thủy"];
const CHI_HANH = ["Thủy", "Thổ", "Mộc", "Mộc", "Thổ", "Hỏa", "Hỏa", "Thổ", "Kim", "Kim", "Thổ", "Thủy"];
const HANH = ["Mộc", "Hỏa", "Thổ", "Kim", "Thủy"];
const TUONG = ["Đồng", "Sinh", "Khắc"];

// Khí Vị
const KHIVI = ["Vượng", "Tướng", "Hưu", "Tù", "Tử"];
// lục hợp
const LUC_HOP = [1, 0, 11, 10, 9, 8, 7, 6, 5, 4, 3, 2];
// Hướng
const HUONG = ["Nhâm", "Tý", "Quý", "Sửu", "Cấn", "Dần", "Giáp", "Mão", "Ất", "Thìn", "Tốn", "Tỵ",
  "Bính", "Ngọ", "Đinh", "Mùi", "Khôn", "Thân", "Canh", "Dậu", "Tân", "Tuất", "Kiền", "Hợi"];

const NAP_AM_5_HANH = ["Hải trung Kim", "Lô trung Hỏa", "Đại lâm Mộc", "Lộ bàng Thổ", "Kiếm phong Kim", "Sơn đầu Hỏa",
  "Giản hạ Thủy", "Thành đầu Thổ", "Bạch lạp Kim", "Dương liễu Mộc", "Tuyền trung Thủy", "Ốc thượng Thổ",
  "Phích lịch Hỏa", "Tùng bách Mộc", "Trường lưu Thủy", "Sa trung Kim", "Sơn hạ Hỏa", "Bình địa Mộc",
  "Bích thượng Thổ", "Kim bạc Kim", "Phúc đăng Hỏa", "Thiên hà Thủy", "Đại dịch Thổ", "Thoa xuyến Kim",
  "Tang chá Mộc", "Đại khê Thủy", "Sa trung Thổ", "Thiên thượng Hỏa", "Thạch lựu Mộc", "Đại hải Thủy"];
const napAm5Hanh_CL = NAP_AM_5_HANH;
const GIAI_NHIA_NAP_AM_5_HANH = ["vàng dưới biển", "lửa trong lò", "cây rừng lớn", "đất bên đường", "vàng mũi kiếm", "lửa đầu núi",
  "nước dưới khe", "đất đầu thành", "vàng chân đèn", "gổ dương liễu", "nước dưới suối", "đất trên nóc",
  "lửa sấm sét", "gổ cây tùng", "nước nguồn chảy", "vàng trong cát", "lửa dưới núi", "cây sát đất",
  "đất trên vách", "vàng pha bạc", "lửa đèn lồng", "nước ngân hà", "khu đất rộng", "vàng trang sức",
  "gỗ cây dâu", "nước khe lớn", "đất lẫn cát", "lửa trên trời", "gỗ thạch lựu", "nước biển rộng"];

const I_BANHTO_CAN = ['giáp: bất khai thương tài vật hao vong: không nên mở kho, tiền của hao mất',
  'ất: bất tải thực thiên chu bất trưởng: không nên gieo trồng, ngàn gốc không lên',
  'bính: bất tu táo tất kiến hỏa ương: không nên sửa bếp, sẽ bị hỏa tai',
  'đinh: bất thế đầu đầu chủ sanh sang: không nên cắt tóc, đầu sinh ra nhọt',
  'mậu: bất thụ điền điền chủ bất tường: không nên nhận đất, chủ không được lành',
  'kỷ: bất phá khoán nhị chủ tịnh vong: không nên phá khoán, cả 2 chủ đều mất',
  'canh: bất kinh lạc chức cơ hư trướng: không nên quay tơ, cũi dệt hư hại ngang',
  'tân: bất hợp tương chủ nhân bất thường: không nên trộn tương, chủ không được nếm qua',
  'nhâm: bất ương thủy nan canh đê phòng: không nên tháo nước, khó canh phòng đê',
  'quý: bất từ tụng lí nhược địch cường: không nên kiện tụng, ta lý yếu địch mạnh'];

const I_BANHTO_CHI = ['tý: bất vấn bốc tự nhạ tai ương: không nên gieo quẻ hỏi, tự rước lấy tai ương',
  'sửu: bất quan đới chủ bất hoàn hương: không nên đi nhận quan, chủ sẽ không hồi hương',
  'dần: bất tế tự quỷ thần bất thường: không nên tế tự, quỷ thần không bình thường',
  'mão: bất xuyên tỉnh tuyền thủy bất hương: không nên đào giếng, nước sẽ không trong lành',
  'thìn: bất khốc khấp tất chủ trọng tang: không nên khóc lóc, chủ sẽ có trùng tang',
  'tỵ: bất viễn hành tài vật phục tàng: không nên đi xa tiền của mất mát',
  'ngọ: bất thiêm cái thất chủ canh trương: không nên làm lợp mái nhà, chủ sẽ phải làm lại',
  'mùi: bất phục dược độc khí nhập tràng: không nên uống thuốc, khí độc ngấm vào ruột',
  'thân: bất an sàng quỷ túy nhập phòng: không nên kê giường, quỷ ma vào phòng',
  'dậu: bất hội khách tân chủ hữu thương: không nên hội khách, tân chủ có hại',
  'tuất: bất cật khuyển tác quái thượng sàng: không nên ăn chó, quỉ quái lên giường',
  'hợi: bất giá thú tất chủ phân trương: không nên làm cưới gả, sẽ ly biệt cưới khác'];

const TEN_THOI_THAN = ["Đại an", "Lưu niên", "Tốc hỷ", "Xích khẩu", "Tiểu cát", "Không vong"];

// Hoàng Hắc Đạo
const H_H_DAO = [
  'Thanh Long',
  'Minh Đường',
  'Thiên Hình',
  'Chu Tước',
  'Kim Quỹ',
  'Thiên Đức',
  'Bạch Hổ',
  'Ngọc Đường',
  'Thiên Lao',
  'Huyền Vũ',
  'Tư Mệnh',
  'Câu Trần'];

// Hoàng Đạo Cát Thần
const H_D_CT = [
  'nguyệt tiên, phúc đức',
  'thiên đức, bảo quang',
  'thiên khai, thiếu vi',
  'nhật tiên, phượng liễn',
  'thiên quý, thái ất',
  'minh phụ, quý nhân'
];

// Hắc Đạo Hung Thần
export const H_D_HT = [
  ' ', ' ',
  'thiên hình',
  'thiên tụng',
  ' ', ' ',
  'thiên sát',
  ' ',
  'tỏa thần',
  'thiên ngục',
  ' ',
  'địa ngục'
];

const SU_KIEN_DL = [];

function Event(day, month, detail) {
  SU_KIEN_DL[month] ||= [];
  SU_KIEN_DL[month][day] = detail
}

export const list_su_kien_dl = [
  new Event(9, 1, "Học sinh-Sinh viên VN"),
  new Event(3, 2, "Thành lập Đảng CS-Việt Nam"),
  new Event(27, 2, "Thầy thuốc Việt Nam"),
  new Event(8, 3, "Quốc tế Phụ nữ"),
  new Event(20, 3, "Quốc tế Hạnh phúc"),
  new Event(26, 3, "Thành lập Đoàn TNCS-HCM"),
  new Event(21, 4, "Sách Việt Nam"),
  new Event(30, 4, "Thống nhất đất nước"),
  new Event(1, 5, "Quốc tế lao động"),
  new Event(7, 5, "Chiến thắng Điện Biên Phủ"),
  new Event(15, 5, "Thành lập đội TNTP-HCM"),
  new Event(19, 5, "sinh Bác Hồ"),
  new Event(1, 6, "Quốc tế thiếu nhi"),
  new Event(27, 7, "Thương binh liệt sỹ"),
  new Event(19, 8, "Cách mạng tháng 8"),
  new Event(13, 10, "Doanh nhân Việt Nam"),
  new Event(20, 10, "Phụ nữ Việt Nam"),
  new Event(20, 11, "Nhà giáo Việt Nam"),
  new Event(22, 12, "Thành lập quân đội ND-VN"),
  new Event(24, 12, "Giáng Sinh")
]

export default {
  SU_KIEN_DL,

  CAN, CHI, TUAN, THANG, GIO_HD, TIET_KHI,
  AM_LICH, TIET, TIET24, TRUC12, TINH28,
  can12, can24, can36, can36_CL, can48, can64, C_H,
  CAN_HANH, CHI_HANH, HANH, TUONG, KHIVI, LUC_HOP, HUONG,
  NAP_AM_5_HANH, GIAI_NHIA_NAP_AM_5_HANH,
  I_CAT_NHAT, I_HUNG_NHAT, I_12_TRUC, I_BANHTO_CAN, I_BANHTO_CHI, I_CAT_THOI, I_HUNG_THOI, I_SU,
  CHI_GIO, TEN_THOI_THAN, H_H_DAO, H_D_CT, H_D_HT, list_su_kien_dl
}
