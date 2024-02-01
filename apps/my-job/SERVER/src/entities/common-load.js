module.exports = function (_commonFilePath) {
  if (!_commonFilePath) {
    _commonFilePath = './common-variable'
  }
  const common = require(_commonFilePath)
  for (const key in common) {
    eval(`${key}=common.${key}`)
  }
};
