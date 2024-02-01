const fs = require('fs');
const express = require('express');
const router = express.Router();
//----controlers add manual-----------
const isAuth = require("../middleware/isAuth");
const commonCtrl = require("../Controlers/CommonCtrl");
const { upercaseLastLeter, log } = require("../Consts")

const ERROR = (msg = "request is not exist") => ({
  msg,
  data: []
});
//--------------Auto load Controlers----------------------------
try {
  const pathCtrl = "../Controlers";
  const files = fs.readdirSync(`${__dirname}/${pathCtrl}`);
  files.forEach(file => {
    const ctrlName = file.substr(0, file.length - 3);
    eval(`${ctrlName}=require('${pathCtrl}/${ctrlName}')`)
  });
} catch (exc) {
  log(exc);
}

router.post("/signin", UserCtrl.submitUser);
router.post("/login", UserCtrl.postLogin);
router.post("/user/refresh", UserCtrl.postRefresh);
router.get("/user", isAuth, UserCtrl.getUser);

// router.get('/:ctrl', isAuth, Common.allDatas);
router.get('/allDatas/:ctrl', isAuth, commonCtrl.allDatas);
router.get('/getPage/:ctrl', isAuth, commonCtrl.getPage);
router.post('/update/:ctrl', isAuth, commonCtrl.update);
router.post('/create/:ctrl', isAuth, commonCtrl.create);
router.post('/removes/:ctrl', isAuth, commonCtrl.removes);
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
