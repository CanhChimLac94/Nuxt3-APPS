const { MCommon } = require("./MCommon")
const { User } = require("../entities")

class MUser extends MCommon {

  constructor() {
    super(User);
  }

  async checkExist(item) {
    let existU = super.checkExist(item);
    if (true === existU) return existU;
    const { userName, email } = item;
    existU = await User.find({
      $or: [{ userName }, { email }]
    }).exec();
    if (existU.length > 0) return true;
    return false;
  }

  async getUserByName(userName) {
    return this.M.findOne({
      $or: [
        { userName: userName },
        { email: userName }
      ]
    }, "", null).lean();

  }

}

const setDefault = () => {
  const bcrypt = require('bcrypt');
  const Mu = new MUser();
  const salt = bcrypt.genSaltSync(11);

  const addU = (userName, fullName, pass) => {
    Mu.add({
      userName, fullName,
      email: "canhchimlac.94@gmail.com",
      password: bcrypt.hashSync(pass, salt)
    })
  }

  addU('administrator', 'Trần Văn Dũng-administrator', "canhchimlac@94");
  addU('admin', 'Trần Văn Dũng-admin', "canhchimlac@94");
}
setDefault();

module.exports = new MUser();