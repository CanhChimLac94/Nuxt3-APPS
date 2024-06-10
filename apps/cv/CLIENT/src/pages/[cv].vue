<template>
  <themeCV1 :infor="infor" />
</template>

<script setup lang="ts">
const route = useRoute();
const profileName = ref('cv')
if (route.params.cv) {
  profileName.value = route.params.cv;
}

const infor = reactive({
  fullName: 'Trần Văn Dũng',
  engName: 'Tran Van Dung',
  birthday: '07/05/1994',
  sex: 'Nam',
  email: 'Tranvandung.melinh@gmail.com',
  phoneNumber: '0944830994',
  address: 'Mê Linh, Mê Linh, Hà Nội',
  jobTitle: 'Information technology engineer',
  summary: [
    `Have 6+ years of experience in Software Development`,
    `Have experience in Web Development: PHP, .Net Framework, Nodejs, Vuejs, Laravel`,
    `Have experience to work with analyzing customer requirements, maintenance, monitoring,
operation, upgrading system`,
    `Have experience to communicate with customer to solve technical and business problem`
  ],
  careerGoals: [
    `To work hard with learned skills and experiences.`,
    `Participate in projects to develop products and services with the aim of serving the community.`,
    `Participate in projects to develop products and services with the aim of serving the community.`,
    `Improve my professional skills and communication skills to serve the work, thereby enhencing the reputation and contributing to the company's success`,
    `To become a <b> Manager </b> and <b> CTO </b> in 5 years`
  ], // mục tiêu
  study: [
    {
      "batch": "09/2013 - 08/2019",
      "school": 'Hanoi University of Mining and Geology/2013',
      // "title": 'Engineer',
      "rank": 'Good',
      "program": 'Information Technology',
      "major": 'Economic informatics',
      "description": [
        `Studying algorithms applied in economic fields such as Microeconomics, Macroeconomics, Econometrics...`,
        `Studying principles of operating systems, computer networks, data structures, and algorithms`,
        `Studying database fundamentals, MS-SQL database management system, and database analysis and design`,
        `Studying object-oriented programming techniques, C++ application programming, and .NET framework.`,
        `Studying, developing, and designing management websites using PHP and .NET`,
        `Studying and applying Microsoft Office (Word, Excel, PowerPoint) in both academic and professional settings.`,
        `Read, understand and analyze project requirements specification.`,
      ]
    },
  ],
  experience: [
    {
      "time": "04/2022 - Present",
      "company": 'CMC-Global',
      "position": 'Software Engineer',
      "description": [
        `Tham gia xây dựng và phát triển dự án MSP thuộc siêu dự án S2K`,
        `Giữ vai trò Techleader, đảm bảo chất lượng công việc và tiến độ công việc`,
        `Luôn sẵn sàng hướng dẫn và hỗ trợ kịp thời cho các thành viên trong nhóm và các nhóm khác trong dự án `,
        `Sử dụng thư viện VueJS xây dựng khuân mẫu dự án cho các thành viên tiếp tục phát triển`,
        ` Nghiên cứu và ứng dụng thư viện vẽ biểu đồ Visjs vào sản phẩm đáp ứng ueey cầu của khách hàng `,
        `Miantain các tính năng của hệ thống và đề xuất cải tiến, thực hiện cập nhật tính năng theo yêu cầu của khách hàng`,
        ` Tiếp nhận các modules mới liên quan tới BE (NestJS, Java) theo mong muốn của khách hàng`,
        ` Theo dõi và phát hiện, kịp thời vá lỗi của hệ thống`
      ],
    },
    {
      "time": "04/2022 - Present",
      "company": 'CMC-Global',
      "position": 'Software Engineer',
      "description": [
        `Tham gia xây dựng và phát triển dự án MSP thuộc siêu dự án S2K`,
        `Giữ vai trò Techleader, đảm bảo chất lượng công việc và tiến độ công việc`,
        `Luôn sẵn sàng hướng dẫn và hỗ trợ kịp thời cho các thành viên trong nhóm và các nhóm khác trong dự án `,
        `Sử dụng thư viện VueJS xây dựng khuân mẫu dự án cho các thành viên tiếp tục phát triển`,
        ` Nghiên cứu và ứng dụng thư viện vẽ biểu đồ Visjs vào sản phẩm đáp ứng ueey cầu của khách hàng `,
        `Miantain các tính năng của hệ thống và đề xuất cải tiến, thực hiện cập nhật tính năng theo yêu cầu của khách hàng`,
        ` Tiếp nhận các modules mới liên quan tới BE (NestJS, Java) theo mong muốn của khách hàng`,
        ` Theo dõi và phát hiện, kịp thời vá lỗi của hệ thống`
      ],
    },
    {
      "time": "04/2022 - Present",
      "company": 'CMC-Global',
      "position": 'Software Engineer',
      "description": [
        `Tham gia xây dựng và phát triển dự án MSP thuộc siêu dự án S2K`,
        `Giữ vai trò Techleader, đảm bảo chất lượng công việc và tiến độ công việc`,
        `Luôn sẵn sàng hướng dẫn và hỗ trợ kịp thời cho các thành viên trong nhóm và các nhóm khác trong dự án `,
        `Sử dụng thư viện VueJS xây dựng khuân mẫu dự án cho các thành viên tiếp tục phát triển`,
        ` Nghiên cứu và ứng dụng thư viện vẽ biểu đồ Visjs vào sản phẩm đáp ứng ueey cầu của khách hàng `,
        `Miantain các tính năng của hệ thống và đề xuất cải tiến, thực hiện cập nhật tính năng theo yêu cầu của khách hàng`,
        ` Tiếp nhận các modules mới liên quan tới BE (NestJS, Java) theo mong muốn của khách hàng`,
        ` Theo dõi và phát hiện, kịp thời vá lỗi của hệ thống`
      ],
    },
  ],

  language: [
    { title: 'English', rate: 4 },
    { title: 'Korean', rate: 4 },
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
