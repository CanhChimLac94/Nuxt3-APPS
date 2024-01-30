const SECRET_PRIVATE_KEY = 'expressnuxtsecret'

const PUBLIC_PART = `${__dirname}/../public`

const upercaseLastLeter = (txt) => {
  if (!txt || txt.length <= 0) return txt;
  return txt[0].toUpperCase() + txt.slice(1);
}

const removeUnicode = (str) => {
  str = str.toLowerCase();
  str = str.replace(/à|á|ạ|ả|ã|â|ầ|ấ|ậ|ẩ|ẫ|ă|ằ|ắ|ặ|ẳ|ẵ/g, "a");
  str = str.replace(/è|é|ẹ|ẻ|ẽ|ê|ề|ế|ệ|ể|ễ/g, "e");
  str = str.replace(/ì|í|ị|ỉ|ĩ/g, "i");
  str = str.replace(/ò|ó|ọ|ỏ|õ|ô|ồ|ố|ộ|ổ|ỗ|ơ|ờ|ớ|ợ|ở|ỡ/g, "o");
  str = str.replace(/ù|ú|ụ|ủ|ũ|ư|ừ|ứ|ự|ử|ữ/g, "u");
  str = str.replace(/ỳ|ý|ỵ|ỷ|ỹ/g, "y");
  str = str.replace(/đ/g, "d");
  // Some system encode vietnamese combining accent as individual utf-8 characters
  str = str.replace(/\u0300|\u0301|\u0303|\u0309|\u0323/g, ""); // Huyền sắc hỏi ngã nặng 
  str = str.replace(/\u02C6|\u0306|\u031B/g, ""); // Â, Ê, Ă, Ơ, Ư
  // str = str.replace(/ /g, "-")
  return str;
}

const log = (...args) => {
  console.log("\x1b[34m", "DEBUG:", "\x1b[36m", ...args, "\x1b[0m");
}

const errorJson = (res, msg, code = 400) => {
  const responseData = {
    code,
    msg: msg || "Excute failed",
  };
  return res.send(responseData);
}

const successJson = (res, datas, msg) => {
  const responseData = {
    code: 200,
    msg: msg || "Excute successed",
    datas
  }
  res.send(responseData);
  return res;
  return res.status(200).json(responseData);
}

module.exports = {
  SECRET_PRIVATE_KEY,
  PUBLIC_PART,
  log, debug: log,
  upercaseLastLeter,
  errorJson, successJson,
  removeUnicode,
}