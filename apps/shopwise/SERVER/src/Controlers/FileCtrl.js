const fs = require("fs");
const { errorJson: error, successJson: success, debug, PUBLIC_PART } = require("../Consts")

const postUpload = async (req, res, next) => {
  const files = req.files;
  let location = 'https://img.freepik.com/free-photo/erawan-waterfall-autumn-thailand-beautiful-waterfall-with-emerald-pool-nature_335224-777.jpg';
  const file = files[0];
  const filePath = `${PUBLIC_PART}/${file.originalname}`;
  await fs.rename(file.path, filePath, (err) => {
    if (!err) {
      location = `/file/${file.originalname}`;
      return success(res, { location });
    } else {
      return success(res, { location });
    }
  });
}

module.exports = {
  postUpload
}
