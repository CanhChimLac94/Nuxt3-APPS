const jwt = require("jsonwebtoken");
const { errorJson, debug } = require('../Consts')

module.exports = (req, res, next) => {
  // return next();
  const authHeader = req.get("Authorization");
  try {
    const token = authHeader.split(" ")[1];
    let decodedToken = jwt.verify(token, "expressnuxtsecret");
    // debug(decodedToken);
    if (!decodedToken) {
      res.status(401)
      return errorJson(res, "Not authenticated.", 401);
    }
    req.user = decodedToken;
    req.userId = decodedToken.uid;
  } catch (err) {
    res.status(401)
    return errorJson(res, `Not authenticated: ${err.message}`, 401);
  }
  next();
};