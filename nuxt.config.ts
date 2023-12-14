// https://nuxt.com/docs/api/configuration/nuxt-config
const execSync = require('child_process').execSync;
const args = process.argv.splice(2, process.argv.length - 2)
    .map(arg => arg.replace(/^--/, ''));

console.log("DEBUG: args", {args, argraw: process.argv});

const rootDir = "src";

const app = process.env.DEPLOY_APP;
// const app = process.env;

const appConfig = {};  import(`/apps/${app}/nuxt.config.ts`).then(res => res.default);

// console.log("DEBUG:", { app, appConfig });

exit();

export default defineNuxtConfig({
  // devtools: { enabled: true },
  // srcDir: rootDir,
  // alias: {
  //   "~": "",
  //   "@": "",
  //   "assets": `${rootDir}/assets`,
  //   'images': `${rootDir}/assets/images`,
  //   '@plugins': `~/plugins`,

  // },
  // components: [
  //   'components',
  //   { path: 'components/base', prefix: 'b' },
  //   { path: 'components/base/dropdown', prefix: 'bdd' },
  //   { path: 'components/dropdown', prefix: 'dd' },
  //   { path: 'components/contents', prefix: 'cont' },
  // ],
  // modules: [
  //   '@kevinmarrec/nuxt-pwa',
  //   // async (options, nuxt) => {
  //   //   nuxt.hooks.hook("vite:extendConfig", (config) =>
  //   //     // @ts-ignore
  //   //     config.plugins.push(vuetify())
  //   //   );
  //   // },
  // ],
  // css: [

  // ],
  // app: {
  //   head: {
  //     link: [
  //       // Animation CSS 
  //       { rel: 'stylesheet', href: "assets/css/animate.css" },
  //       // Latest Bootstrap min CSS 
  //       { rel: 'stylesheet', href: "assets/bootstrap/css/bootstrap.min.css" },
  //       // Google Font 
  //       { rel: 'stylesheet', href: "https://fonts.googleapis.com/css?family=Roboto:100,300,400,500,700,900&display=swap" },
  //       { rel: 'stylesheet', href: "https://fonts.googleapis.com/css?family=Poppins:200,300,400,500,600,700,800,900&display=swap" },
  //       // Icon Font CSS
  //       { rel: 'stylesheet', href: "assets/css/all.min.css" },
  //       { rel: 'stylesheet', href: "assets/css/ionicons.min.css" },
  //       { rel: 'stylesheet', href: "assets/css/themify-icons.css" },
  //       { rel: 'stylesheet', href: "assets/css/linearicons.css" },
  //       { rel: 'stylesheet', href: "assets/css/flaticon.css" },
  //       { rel: 'stylesheet', href: "assets/css/simple-line-icons.css" },
  //       // // owl carousel CSS
  //       // { rel: 'stylesheet', href: "assets/owlcarousel/css/owl.carousel.min.css" },
  //       // { rel: 'stylesheet', href: "assets/owlcarousel/css/owl.theme.css" },
  //       // { rel: 'stylesheet', href: "assets/owlcarousel/css/owl.theme.default.min.css" },
  //       // // Magnific Popup CSS
  //       // { rel: 'stylesheet', href: "assets/css/magnific-popup.css" },
  //       // Slick CSS
  //       { rel: 'stylesheet', href: "assets/css/slick.css" },
  //       { rel: 'stylesheet', href: "assets/css/slick-theme.css" },
  //       // Style CSS 
  //       { rel: 'stylesheet', href: "assets/css/style.css" },
  //       { rel: 'stylesheet', href: "assets/css/responsive.css" },
  //     ],
  //     script: [
  //       { src: "assets/js/jquery-3.6.0.min.js" },
  //       //  popper min js // 
  //       { src: "assets/js/popper.min.js" },
  //       //  Latest compiled and minified Bootstrap //  
  //       { src: "assets/bootstrap/js/bootstrap.min.js" },
  //       //  owl-carousel min js  //  
  //       { src: "assets/owlcarousel/js/owl.carousel.min.js" },
  //       //  magnific-popup min js  //  
  //       { src: "assets/js/magnific-popup.min.js" },
  //       //  waypoints min js  //  
  //       { src: "assets/js/waypoints.min.js" },
  //       //  parallax js  //  
  //       { src: "assets/js/parallax.js" },
  //       //  countdown js  //  
  //       { src: "assets/js/jquery.countdown.min.js" },
  //       //  imagesloaded js //  
  //       { src: "assets/js/imagesloaded.pkgd.min.js" },
  //       //  isotope min js //  
  //       { src: "assets/js/isotope.min.js" },
  //       //  jquery.dd.min js // 
  //       { src: "assets/js/jquery.dd.min.js" },
  //       //  slick js // 
  //       { src: "assets/js/slick.min.js" },
  //       //  elevatezoom js // 
  //       { src: "assets/js/jquery.elevatezoom.js" },
  //       //  scripts js //  
  //       { src: "assets/js/scripts.js" },
  //     ]
  //   }
  // },

  ...appConfig,

})
