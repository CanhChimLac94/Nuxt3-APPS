const express = require('express');
const router = express.Router();
const fs = require('fs');
//----controlers add manual-----------
const isAuth = require("../middleware/isAuth");
// const NewsCtrl = require("../Controlers/NewsCtrl")
const Common = require("../Controlers/CommonCtrl");
const { upercaseLastLeter, log } = require("../Consts")

const ERROR = (msg = "request is not exist") => ({
  msg,
  data: []
});
//---------------------------------------------

//--------------Auto load Controlers----------------------------
try {
  const pathCtrl = __dirname + "/../Controlers";
  const files = fs.readdirSync(pathCtrl);
  files.forEach(file => {
    const name = file.substr(0, file.length - 3);
    const pathName = "../Controlers/" + name;
    // console.log("LOAD-CONTRL:", { name, pathName });
    eval(name + "=" + "require('" + pathName + "')")
  });
} catch (exc) {
  log(exc);
}

//=======================

// router.post('/users/', function (req, res, next) {
//   const param = req.body;
//   User.find({}, "", function (err, us) {
//     users = us;
//     return res.json({
//       users: users,
//       params: param
//     });
//   });
// });

router.post("/signin", UserCtrl.submitUser);
router.post("/login", UserCtrl.postLogin);
router.post("/user/refresh", UserCtrl.postRefresh);
router.get("/user", isAuth,  UserCtrl.getUser);

// router.get('/:ctrl', isAuth, Common.allDatas);
router.get('/allDatas/:ctrl', isAuth, Common.allDatas);
router.get('/getPage/:ctrl', isAuth, Common.getPage);
router.post('/update/:ctrl', isAuth, Common.update);
router.post('/create/:ctrl', isAuth, Common.create);
router.post('/removes/:ctrl', isAuth, Common.removes);
router.get('/post/chuyen-muc/:topicCode', PostCtrl.getList);
router.get('/post/detail/:postId', PostCtrl.getDetail);
router.get('/post/bytopic', PostCtrl.getDetail);

const execFnc = (req, res, next) => {
  const { ctrl, method } = req.params;
  const mthd = req.method.toLowerCase();
  const Ctrl = eval(`${upercaseLastLeter(ctrl)}Ctrl`);
  const fnc = Ctrl[`${mthd}${upercaseLastLeter(method)}`] || null;
  if (!fnc) {
    return res.json(ERROR);
  }
  return fnc(req, res, next);
}

router.get("/:ctrl/:method", execFnc);
router.post("/:ctrl/:method", execFnc);

/* GET api listing. */
router.get('/', function (req, res, next) {
  res.send(null);
});
//=======================

module.exports = router;