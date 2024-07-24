import { Injectable, Inject } from "@nestjs/common";
import { Model } from 'mongoose';
// import { MongoProvide } from "@/providers/mongodb.provide";

@Injectable()
export class MongoService {

  model: Model<any>;
  find: any;
  findOne: any;
  add: Function;
  addNew: Function;

  constructor(_model) {
    this.model = _model;
    this.find = _model.find;
    this.findOne = _model.findOne;
    this.add = this.push;
    this.addNew = this.push;
  }

  async getById(id) {
    return this.model.findById(id).lean();
  }

  async findAll() {
    return this.model.find().exec();
  }

  async getAll(filter = {}, select = null) {
    const datas = await this.model.find(filter)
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
    const rawDatas = await this.model.find(filter)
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
    const total = await this.model.countDocuments();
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
    const existM = await this.model.findById(_id).lean();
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
    const m = new this.model(item);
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
    return this.model.findByIdAndUpdate(id, item).exec();

  };

  async remove(item) {
    return this.model.findOneAndDelete(item).exec();
    // return this.model.findOneAndRemove(item).exec();
  };

  async removeById(id) {
    return this.model.findByIdAndDelete(id).exec();
  };

  async removes(_filter = null): Promise<any> {
    return this.model.deleteMany(_filter).exec();
  };

  async removeAll(): Promise<any> {
    return this.removes();
  };

}