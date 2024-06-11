<template>
  <div id="containerCV" class="container cv">
    <div class="row">
      <button class="btn btn-print" @click="print()">Print</button>
    </div>
    <div class="row">
      <div
        class="cv-profile-title_cv"
        v-text="infor.engName || infor.fullName"
      ></div>
    </div>
    <div class="row">
      <div class="cv-content">
        <div class="cv-wrap">
          <div class="cvp-top">
            <div
              class="avatar-user position-relative"
              style="
                background: rgba(0, 0, 0, 0) url('./no_avatar.jpg') repeat
                  scroll 0% 0% / cover;
              "
            ></div>
            <div class="infor-user">
              <div class="cvp-infor">
                <themeCV1InforItem
                  :text="infor.birthday"
                  icon="fa-birthday-cake"
                />
                <themeCV1InforItem :text="infor.sex" icon="fa-venus-mars" />
                <themeCV1InforItem :text="infor.address" icon="fa-map-marker" />
              </div>
              <div class="cvp-infor">
                <themeCV1InforItem :text="infor.phoneNumber" icon="fa-phone" />
                <themeCV1InforItem :text="infor.email" icon="fa-envelope" />
              </div>

              <div class="ui-namebox">
                <h3
                  id="cv-profile-fullname"
                  class="change-color"
                  v-text="infor.fullName"
                ></h3>
                <h4
                  id="cv-profile-job"
                  class="change-color"
                  v-text="infor.jobTitle"
                ></h4>
              </div>
            </div>
          </div>

          <div class="cvp-mid position-relative">
            <span class="line change-bg-color"></span>

            <themeCV1BoxParent
              icon="fa-shapes"
              title="Professionnal summary"
              :content="infor.summary"
            />
            <themeCV1BoxParent
              icon="fa-shapes"
              title="CAREER TAGETS"
              :content="infor.careerGoals"
            />
            <themeCV1BoxParent
              icon="fa-graduation-cap"
              title="Academi"
              :content="infor.study"
              content-obj
            />
            <themeCV1BoxParent
              icon="fa-briefcase"
              title="Work Experience"
              :content="infor.experience"
              content-obj
            />

            <themeCV1BoxParent icon="fa-university">
              <div class="box-content" style="white-space: initial">
                <div class="cv-skills">
                  <h3>
                    <span class="box-title change-color">Language level</span>
                  </h3>

                  <div class="partitions" v-for="l in infor.language">
                    <span class="txt-par" v-text="l.title"></span>
                    <span class="start-par rating-parent">
                      <i
                        class="fa fa-star-o star-fcv change-color rating-child active"
                        v-for="r in l.rate"
                        :title="rates[r]"
                      ></i>
                    </span>
                  </div>
                </div>

                <div class="line-2 change-bg-color"></div>

                <div class="cv-skills">
                  <h3><span class="box-title change-color">Office</span></h3>
                  <div class="partitions" v-for="o in infor.office">
                    <span class="txt-par" v-text="o.title"> </span>
                    <span class="start-par rating-parent">
                      <i
                        class="fa fa-star-o star-fcv change-color rating-child active"
                        v-for="r in o.rate"
                        :title="rates[r]"
                      ></i>
                    </span>
                  </div>
                </div>
              </div>
            </themeCV1BoxParent>

            <themeCV1BoxParent icon="fa-star">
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
          </div>
        </div>
      </div>
    </div>
  </div>
</template>
<script setup lang="ts">
import { RATE, CONTENT_TYPE } from "@/mixins/CONST";
// import { jsPDF } from "jspdf";
import html2pdf from "html2pdf.js/src";

const rates = ref(RATE);

const prop = defineProps({
  infor: {
    type: Object,
    default() {
      return {};
    },
  },
});

const print = () => {
  const docCv = document.getElementById("containerCV");
  const worker = html2pdf().from(docCv).save("docCV.pdf");
  // worker.from(docCv).save("docCV.pdf");
  console.log("html2pdf: ", worker);
};

</script>
<style lang="scss">
@import url("~/assets/scss/themeCV1.scss");
</style>
