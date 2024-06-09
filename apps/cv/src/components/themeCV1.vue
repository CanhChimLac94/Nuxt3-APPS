<template>
  <div id="container" class="container cv">
    <div class="row">
      <div class="cv-profile-title_cv" v-text="infor.fullName"></div>
    </div>
    <div class="row">
      <div class="cv-content">
        <div class="cv-wrap">
          <div class="cvp-top">
            <div class="avatar-user position-relative"
              style="background: rgba(0, 0, 0, 0) url(&quot;./no_avatar.jpg&quot;) repeat scroll 0% 0% / cover;"></div>
            <div class="infor-user">
              <div class="cvp-infor">
                <div class="position-relative">
                  <i aria-hidden="true" class="fa fa-birthday-cake change-color"></i>
                  <span class="cv-profile-birthday" placeholder="Ngày sinh (dd/mm/yyyy)" v-text="infor.birthday"></span>
                </div>
                <div class="position-relative" style="width: 80;">
                  <i aria-hidden="true" class="fa fa-venus-mars change-color"></i>
                  <div class="icoweb has-radio" style="margin-left: 5px; display: block; padding-left: 0;">
                    <span id="cv-profile-gender-value" v-text="infor.sex"></span>
                  </div>
                </div>
                <div class="position-relative">
                  <i aria-hidden="true" class="fa fa-envelope change-color"></i>
                  <div class="icoweb has-radio" style="margin-left: 5px; display: block; padding-left: 0;">
                    <span id="cv-profile-gender-value" v-text="infor.email"></span>
                  </div>
                </div>
              </div>

              <div class="cvp-infor">
                <div class="position-relative">
                  <i aria-hidden="true" class="fa fa-phone change-color"></i>
                  <div class="icoweb has-radio" style="margin-left: 5px; display: block; padding-left: 0;">
                    <span id="cv-profile-gender-value" v-text="infor.phoneNumber"></span>
                  </div>
                </div>
                <div class="position-relative">
                  <i aria-hidden="true" class="fa fa-map-marker change-color"></i>
                  <div class="icoweb has-radio" style="margin-left: 5px; display: block; padding-left: 0;">
                    <span id="cv-profile-gender-value" v-text="infor.address"></span>
                  </div>
                </div>
              </div>

              <div class="ui-namebox">
                <h3 id="cv-profile-fullname" class="change-color" v-text="infor.fullName"></h3>
                <h4 id="cv-profile-job" class="change-color" v-text="infor.jobTitle"></h4>
              </div>
            </div>
          </div>

          <div class="cvp-mid position-relative">
            <span class="line change-bg-color"></span>
            <div class="cvp-box-parent">
              <span class="icon-cv-7 change-color"><i class="fas fa-shapes"></i></span>
              <h3>
                <span class="box-title change-color">Mục tiêu nghề nghiệp</span>
              </h3>
              <div class="box-content" v-html="infor.careerGoals"></div>
              <div class="line-bottom change-bg-color"></div>
            </div>
            <div class="cvp-box-parent">
              <span class="icon-cv-7 change-color"><i class="fa fa-briefcase"></i></span>
              <h3>
                <span class="box-title change-color">Kinh nghiệm làm việc</span>
              </h3>
              <div class="box-content experience" v-for="e in infor.experience">
                <h4><span v-text="e.fromTime"></span> - <span v-text="e.toTime"></span></h4>
                <h4>Công Ty: <span v-text="e.company"></span>
                </h4>
                <h4>Vị trí: <span v-text="e.position"></span></h4>
                <div>
                  <h4>Mô tả:</h4>
                  <p v-text="e.description"></p>
                </div>
              </div>
              <div class="line-bottom change-bg-color"></div>
            </div>
            <div class="cvp-box-parent">
              <span class="icon-cv-7 change-color"><i class="fa fa-graduation-cap"></i></span>
              <h3>
                <span class="box-title change-color">Học vấn</span>
              </h3>
              <div class="box-content" v-for="s in infor.study">
                <h4><span v-text="s.fromTime"></span> - <span v-text="s.toTime"></span></h4>
                <div>
                  <p v-text="s.title"></p>
                  <p>Trường/nơi đào tạo: <span v-text="s.school"></span></p>
                  <p>Xếp loại: <span v-text="s.rank"></span></p>
                  <p>Khoa: <span v-text="s.department"></span></p>
                  <h4>Mô tả:</h4>
                  <p v-text="s.description"></p>
                </div>
              </div>
              <div class="line-bottom change-bg-color"></div>
            </div>
            <div class="cvp-box-parent">
              <span class="icon-cv-7 change-color"><i class="fa fa-university"></i></span>
              <div class="box-content" style="white-space:initial;">
                <div class="cv-skills">
                  <h3><span class="box-title change-color">Ngoại Ngữ</span></h3>
                  <div class="partitions" v-for="l in infor.language">
                    <span class="txt-par" v-text="l.title"></span>
                    <span class="start-par rating-parent">
                      <i class="fa fa-star-o star-fcv change-color rating-child active" v-for="r in l.rate"
                        :title="rates[r]"></i>
                    </span>
                  </div>
                </div>

                <div class="line-2 change-bg-color"></div>
                <div class="cv-skills">
                  <h3><span class="box-title change-color">Tin học</span></h3>
                  <div class="partitions" v-for="o in infor.office">
                    <span class="txt-par" v-text="o.title"> </span>
                    <span class="start-par rating-parent">
                      <i class="fa fa-star-o star-fcv change-color rating-child active" v-for="r in o.rate"
                        :title="rates[r]"></i>
                    </span>
                  </div>
                </div>
              </div>
              <div class="line-bottom change-bg-color"></div>
            </div>
            <div class="cvp-box-parent">
              <span class="icon-cv-7 change-color"><i class="fa fa-star"></i></span>
              <div class="box-content" style="white-space:initial;">
                <div class="cv-skills">
                  <h3><span class="box-title change-color">Kỹ năng</span></h3>
                  <ul class="check-list lh-28 mb-5" style="margin-bottom: 0;">
                    <li v-for="sk in infor.skills"><i class="fas fa-check-circle change-color"></i> <span
                        v-text="sk"></span> </li>
                  </ul>
                </div>

                <div class="line-2 change-bg-color"></div>
                <div class="cv-skills">
                  <h3><span class="box-title change-color">Sở thích</span></h3>
                  <ul class="check-list lh-28 mb-5" style="margin-bottom: 0;">
                    <li v-for="int in infor.interest"><i class="fas fa-check-circle change-color"></i> <span
                        v-text="int"></span> </li>
                  </ul>
                </div>
              </div>
              <div class="line-bottom change-bg-color"></div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
// import { ref, reactive } from "vue";

const rates = ref([
  '', '',
  "Kém", "Trung Bình", "Khá", "Giỏi"
]);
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

</script>
