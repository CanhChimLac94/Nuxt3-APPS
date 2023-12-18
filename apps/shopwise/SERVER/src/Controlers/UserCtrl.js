const { MUser } = require("../Models");
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const { errorJson: error, successJson: success, debug, SECRET_PRIVATE_KEY } = require("../Consts")

const getTokens = (email, uid) => {
  const token = jwt.sign({ email, uid }, SECRET_PRIVATE_KEY, {
    expiresIn: "60m",
    // expiresIn: "5s",
  });
  const refreshToken = jwt.sign({ email, uid }, SECRET_PRIVATE_KEY, {
    expiresIn: "160m",
    // expiresIn: "6s",
  });
  return {
    token, refreshToken
  }
}

const getUser = async (req, res, next) => {
  const user = req.user;
  // debug(user);
  return success(res, { user });
  // return res.json({user});
};

const submitUser = async (req, res, next) => {
  var data = req.body;
  let pass = data.password;
  let salt = bcrypt.genSaltSync(11);
  let pass_hash = bcrypt.hashSync(pass, salt);

  let users = await MUser.find({
    $or: [
      { user_name: data.username },
      { email: data.username }
    ]
  }, "", null).exec();
  if (users.length > 0) {
    return error(res, "Tên đăng nhập hoặc email đã được dăng ký");
  }
  let u = new MUser({
    user_name: data.username,
    full_name: data.fullname,
    email: data.email,
    password: pass_hash,
    active: true,
    code_authentication: "",
    info: "",
  });
  await u.save();
  u.password = undefined;

  return success(res, { user: u }, "created user");
};

const postLogin = async (req, res, next) => {
  let data = req.body;
  const user = await MUser.getUserByName(data.userName);

  if (user) {
    if (bcrypt.compareSync(data.password, user.password)) {
      const tokens = getTokens(user.userName, user._id);
      return success(res, tokens);
    }
  }
  return error(res, "", 401);
};

const postRefresh = async (req, res, next) => {
  // const { body, query, params } = req;
  const { refreshToken } = req.body;
  let decodedToken = jwt.verify(refreshToken, SECRET_PRIVATE_KEY);
  const tokens = getTokens(decodedToken.email, decodedToken.uid);
  return success(res, tokens);
}

const addU = async (req, res, next) => {
  let pass = '123456';
  let salt = bcrypt.genSaltSync(11);
  let pass_hash = bcrypt.hashSync(pass, salt);

  // await MUser.removeAll();

  // const u = await MUser.add({
  //   userName: "admin",
  //   fullName: "admin",
  //   email: "admin.test@admin.com",
  //   password: pass_hash,
  //   active: true,
  //   codeAuthentication: "",
  //   info: {},
  // });

  // console.log("add user: ", u);
  // return res.json(u);
}

const testFnc = async () => {
  const resData = MUser.find();
  console.log("res data:", resData);
}

module.exports = {
  getUser,
  submitUser,
  postLogin,
  postRefresh,
  addU,
}