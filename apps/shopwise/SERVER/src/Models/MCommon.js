const { log } = require("../Consts");

class MCommon {

  constructor(M) {
    this.M = M;
    this.find = M.find;
    this.findOne = M.findOne;
    this.add = this.push;
    this.addNew = this.push;
  }

  async getById(id) {
    return this.M.findById(id).lean();
  }

  async getAll(filter = {}, select = null) {
    const datas = await this.M.find(filter)
      .sort({ updated: -1 })
      .select(select)
      .lean();
    return datas.map(item => {
      return {
        ...item,
        id: item._id.toString()
      }
    })
  }

  async getPage(page, size, filter = {}) {
    const rawDatas = await this.M.find(filter)
      .sort({ updated: -1 })
      .limit(size)
      .skip((page - 1) * size)
      .lean();
    const datas = rawDatas.map(item => {
      return {
        ...item,
        id: item._id
      };
    });
    const total = await this.M.count();
    const totalPage = Math.ceil(total / size);
    return {
      page, size,
      total, totalPage,
      datas,
    }
  }

  async checkExist(item) {
    if (!item) return true;
    const { _id } = item;
    const existM = await this.M.findById(_id).lean();
    if (existM) {
      return true;
    }
    return false;
  }

  async push(item) {
    if (true === await this.checkExist(item)) {
      return {
        ...item,
        msg: "data has exist",
        status: "fail",
        fail: true,
      };
    }
    const m = new this.M(item);
    const data = await m.save();
    return {
      ...data._doc,
      msg: "data saved",
      status: "pass",
      fail: false,
    };
  };

  async update(item) {
    const { id } = item;
    if (!id) return;
    return this.M.findByIdAndUpdate(id, item).exec();

  };

  async remove(item) {
    return this.M.findOneAndRemove(item).exec();
  };

  async removeById(id) {
    return this.M.findByIdAndRemove(id).exec();
  };

  async removeAll() {
    return this.M.deleteMany().exec();
  };

  async removes(_filter) {
    const filter = _filter || {};
    return this.M.deleteMany(filter).exec();
  }
}

module.exports = {
  MCommon
};