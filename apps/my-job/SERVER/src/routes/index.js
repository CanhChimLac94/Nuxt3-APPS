var express = require('express');
var router = express.Router();
const fs = require('fs');
// const UserCtrl = require('../Controlers/UserCtrl');

// let tiktokApp;

// (async () => {
//   tiktokApp = await tiktok();
// })();
//--------------Auto load controlser----------------------------
// try {
//     var pathCtrl = __dirname + "/../Controlers";
//     var files = fs.readdirSync(pathCtrl);
//     files.forEach(file => {
//         var name = file.substr(0, file.length - 3);
//         var pathName = "../Controlers/" + name;
//         eval(name + "=" + "require('" + pathName + "')(db)")
//     });
// } catch (exc) {
//     trace(exc);
// }
//==============================================================
/* GET home page. */
router.get('/', async function(req, res, next) {
    res.render('index', {
        title: 'CanhChimLac.94@gmail.com'
    });
});

// router.post("/submit_user", UserCtrl.submitUser);
// router.post("/authentication", UserCtrl.authentication);

// router.post("/get_date_data", EarningsCtrl.getList);
// router.post("/submit_earnings", EarningsCtrl.submitDate);
// router.post("/remove_earnings", EarningsCtrl.delete);

// router.get('/youtube', Youtube.index);

module.exports = router;