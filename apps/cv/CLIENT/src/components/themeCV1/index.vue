<template>
  <div class="container-cv">
    <div class="row-1">
      <div class="cv-profile-title_cv" v-text="infor.engName || infor.fullName"></div>
    </div>
    <div class="row-2">
      <div class="cv-content">
        <div class="cv-wrap">

          <div class="cvp-top">
            <div class="avatar-user position-relative" :style="styleAvatar"></div>
            <div class="infor-user">
              <div class="cvp-infor">
                <themeCV1InforItem :text="infor.birthday" icon="fa-birthday-cake" />
                <themeCV1InforItem :text="infor.sex" icon="fa-venus-mars" />
                <themeCV1InforItem :text="infor.address" icon="fa-map-marker" />
              </div>
              <div class="cvp-infor">
                <themeCV1InforItem :text="infor.phoneNumber" icon="fa-phone" />
                <themeCV1InforItem :text="infor.email" icon="fa-envelope" />
              </div>

              <div class="ui-namebox">
                <h3 id="cv-profile-fullname" class="change-color" v-text="infor.fullName"></h3>
                <h4 id="cv-profile-job" class="change-color" v-text="infor.jobTitle"></h4>
              </div>
            </div>
          </div>

          <div class="cvp-mid position-relative">
            <span class="line change-bg-color"></span>

            <themeCV1BoxParent icon="fa-shapes" title="Professionnal summary" :content="infor.summary" />
            <themeCV1BoxParent icon="fa-shapes" title="CAREER TAGETS" :content="infor.careerGoals" />
            <themeCV1BoxParent icon="fa-graduation-cap" title="Academi" :content="infor.study" content-obj />
            <themeCV1BoxParent icon="fa-briefcase" title="Work Experience" :content="infor.experience" content-obj />

            <themeCV1BoxParent icon="fa-university" class="languases-and-office">
              <div class="box-content" style="white-space: initial">
                <div class="cv-skills">
                  <h3>
                    <span class="box-title change-color">Language level</span>
                  </h3>
                  <div class="partitions" v-for="l in infor.language">
                    <span class="txt-par" v-text="l.title"></span>
                    <span class="start-par rating-parent" :title="rates[l.rate]">
                      <i class="fa fa-star-o star-fcv change-color rating-child active" v-for="r in l.rate"
                        :key="r"></i>
                      <i class="fa fa-star-o star-fcv rating-child active" v-for="r in (5 - l.rate)" :key="r"></i>
                    </span>
                  </div>
                </div>
                <div class="line-2 change-bg-color"></div>
                <div class="cv-skills">
                  <h3><span class="box-title change-color">Office</span></h3>
                  <div class="partitions" v-for="o in infor.office">
                    <span class="txt-par" v-text="o.title"> </span>
                    <span class="start-par rating-parent" :title="rates[o.rate]">
                      <i class="fa fa-star-o star-fcv change-color rating-child active" v-for="r in o.rate"
                        :key="r"></i>
                      <i class="fa fa-star-o star-fcv rating-child active" v-for="r in (5 - o.rate)" :key="r"></i>
                    </span>
                  </div>
                </div>
              </div>
            </themeCV1BoxParent>
            <themeCV1BoxParent icon="fa-star" class="skills-and-hobby">
              <div class="box-content" style="white-space: initial">
                <div class="cv-skills">
                  <h3><span class="box-title change-color">Skills</span></h3>
                  <themeCV1CheckList :list="infor.skills" />
                </div>
                <div class="line-2 change-bg-color"></div>
                <div class="cv-skills">
                  <h3><span class="box-title change-color">Hobby</span></h3>
                  <themeCV1CheckList :list="infor.interest" />
                </div>
              </div>
            </themeCV1BoxParent>
            <themeCV1BoxParent icon="fa-tasks" title="Personal Projects">
              <div class="box-content">
                <div class="personal-project">
                  <themeCV1CheckList :list="infor.personalProjects" link />
                </div>
              </div>
            </themeCV1BoxParent>

            <themeCV1BoxParent icon="fa-briefcase" title="TECHNOLOGY AND SOFTWARE DEVELOPMENT SKILLS">
              <div class="box-content">
                <div class="partitions no-border">
                  <div class="start-par rating-parent d-flex justify-content-center w-100">
                    <i class="fa fa-star-o star-fcv change-color rating-child active" v-for="r in 3" :key="r"></i>
                  </div>
                </div>
                <div class="cv-skills cv-tech-skills" v-for="(s, si) in infor.techSkills" :key="si">
                  <h3>
                    <span class="box-title change-color" v-html="si"></span>
                  </h3>
                  <div class="partitions" v-for="(item, i) in s" :key="i">
                    <span class="txt-par">
                      <h4 v-text="item.name"></h4>
                    </span>
                    <span class="start-par rating-parent" :title="getTechRate(item.rate)">
                      <i class="fa fa-star-o star-fcv change-color rating-child active" v-for="r in item.rate"
                        :key="r"></i>
                      <i class="fa fa-star-o star-fcv rating-child active" v-for="r in (10 - item.rate)" :key="r"></i>
                    </span>
                  </div>
                </div>
              </div>
            </themeCV1BoxParent>
            <themeCV1BoxParent icon="fa-certificate" title="Certificates">
              <div class="box-content">
                <div class="certificate-contain" v-for="(cer, ic) in infor.certificates" :key="ic">
                  <div class="line1 line-start">
                    <i class="fa fa-star fa-sm" v-for="i in 3"></i>
                  </div>
                  <div class="cerificate-content" :style="styleCertificateContent(cer)">
                  </div>
                </div>
              </div>
            </themeCV1BoxParent>

          </div>
        </div>
      </div>
    </div>
  </div>
</template>
<script setup lang="ts">
import { RATE, TECH_RATE } from "@/mixins/CONST";

const rates = ref(RATE);

const prop = defineProps({
  infor: {
    type: Object,
    default() {
      return {};
    },
  },
});

const getTechRate = (val) => {
  return TECH_RATE(val);
}

const styleAvatar = {
  "background-image": `url('${prop.infor.avatar}')`
}

const styleCertificateContent = (cer) => {
  return {
    "background-image": `url('${cer}')`,
  }
}

</script>
<style lang="scss">
@import url("~/assets/scss/themeCV1.scss");
</style>
