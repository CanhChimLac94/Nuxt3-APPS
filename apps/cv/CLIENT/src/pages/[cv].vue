<template>
  <themeCV1 :infor="infor" />
</template>

<script setup lang="ts">
const route = useRoute();
const profileName = ref('cv')
if(route.params.cv){
  profileName.value = route.params.cv;
}

const infor = reactive({
  fullName: 'Trần Văn Dũng',
  birthday: '07/05/1994',
  sex: 'Nam',
  email: 'Tranvandung.humg@gmail.com',
  phoneNumber: '0944830994',
  address: 'Mê Linh/Mê Linh/Hà Nội',
  jobTitle: 'Kỹ sư CNTT',
  careerGoals: 'Become a CTO', // mục tiêu
  experience: [
    {
      fromTime: '12/2020',
      toTime: '12/2020',
      company: 'Công ty TNHH truyền thông Tầm Nhìn Cộng (Eyeplus Media)',
      position: 'Nhân viên Marketing',
      description: `Social Marketing:
                  Cùng các thành viên trong team quản trị và xây dựng các fanpage: Hệ thống fanpage của blogtamsu,
                  Feedy,... Đây là những fanpage có hàng triệu lượt user follow hàng ngày
                  Định hướng viết bài seeding để phát triển các group về ẩm thực (Vì yêu mà nấu, Cộng đồng nấu ăn Feedy,
                  Hội những người thích ăn cả thế giới)
                  PR nội bộ: Là thành viên công đoàn công ty, tham gia và hỗ trợ triển khai các kế hoạch truyền thông
                  nội bộ, hỗ trợ tổ chức các event như Year end party, sinh nhật công ty, tổ chức sinh nhật cho các
                  thành viên trong tháng...`,

    },
    {
      fromTime: '12/2020',
      toTime: '12/2020',
      company: 'Công ty TNHH truyền thông Tầm Nhìn Cộng (Eyeplus Media)',
      position: 'Nhân viên Marketing',
      description: `Social Marketing:
                  Cùng các thành viên trong team quản trị và xây dựng các fanpage: Hệ thống fanpage của blogtamsu,
                  Feedy,... Đây là những fanpage có hàng triệu lượt user follow hàng ngày
                  Định hướng viết bài seeding để phát triển các group về ẩm thực (Vì yêu mà nấu, Cộng đồng nấu ăn Feedy,
                  Hội những người thích ăn cả thế giới)
                  PR nội bộ: Là thành viên công đoàn công ty, tham gia và hỗ trợ triển khai các kế hoạch truyền thông
                  nội bộ, hỗ trợ tổ chức các event như Year end party, sinh nhật công ty, tổ chức sinh nhật cho các
                  thành viên trong tháng...`,

    },
  ],
  study: [
    {
      fromTime: '09/2013',
      toTime: '09/2018',
      title: 'Kỹ sư',
      school: 'Đại Học mỏ địa chất',
      rank: 'Khá',
      department: 'CNTT',
      description: `Được đào tạo các nghiệp vụ chuyên ngành kế toán
                  Đạt nhiều thành tích trong học tập, học bổng hàng năm`
    },
  ],
  language: [
    {
      title: 'Tiếng Anh',
      rate: 4
    },
    {
      title: 'Tiếng Hàn',
      rate: 4
    },
  ],
  office: [
    { title: "Ms Word", rate: 4 },
    { title: "Ms Excel", rate: 4 },
    { title: "Ms Power Point", rate: 4 },
  ],
  skills: [
    "Kỹ năng tổ chức",
    "Kỹ năng lãnh đạo",
    "Quản lý thời gian hiệu quả",
    "Kỹ năng giao tiếp",
    "Kỹ năng thuyết trình",
    "Dễ dàng thích nghi với môi trường mới",
    "Kỹ năng làm việc theo nhóm",
    "Lập kế hoạch",
    "Tư duy sáng tạo",
    "Giải quyết vấn đề",
  ],
  interest: [
    "Đọc sách",
    "Đi bộ",
    "nghe nhạc",
    "trồng cây"
  ]
});

// const 
</script>
