export const APP_NAME = 'Post';


export const HEAD = {
  title: APP_NAME,
  meta: [
    { name: 'viewport', content: 'width=device-width, initial-scale=1' }
  ],
  link: [
    // { rel: 'stylesheet', href: 'https://awesome-lib.css' }
  ],
  script: [
    //  popper min js // 
    // { src: "assets/js/popper.min.js" },
  ],
  style: [
    // <style type="text/css">:root { color: red }</style>
    // { children: ':root { color: red }', type: 'text/css' }
  ],
  noscript: [
    // <noscript>JavaScript is required</noscript>
    { children: 'JavaScript is required' }
  ]
}

export default {
  APP_NAME,
  HEAD,

}