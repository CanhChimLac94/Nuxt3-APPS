import { Injectable, Inject } from "@nestjs/common";
import { Model } from 'mongoose';
import { MongoDto, MongoCreateDto, MongoProvide } from "../providers/mongodb.provide";

@Injectable()
export class MongoService<
  CreateDto extends MongoCreateDto = any,
  Dto extends MongoDto = any> {

  model: Model<Dto>;
  find: Function;
  findOne: Function;
  add: Function;
  addNew: Function;

  constructor(_model: Model<Dto>) {
    this.model = _model;
    this.find = _model.find;
    this.findOne = _model.findOne;
    this.add = this.push;
    this.addNew = this.push;
  }

  async getById(id: string): Promise<Dto> {
    return this.model.findById(id).exec();
  }

  async findAll(): Promise<Dto[]> {
    return this.model.find().exec();
  }

  async getAll(filter = {}, select = null): Promise<Dto[]> {
    return this.model.find(filter)
      .sort({ updated: -1 })
      .select(select)
      .exec();
  }

  async getPage(page, size, filter = {}) {
    const rawDatas = await this.model.find(filter)
      .sort({ updated: -1 })
      .limit(size)
      .skip((page - 1) * size)
      .lean();
    // console.log("rawDatas: ", rawDatas);
    const datas = rawDatas.map(rowItem => {
      const item = rowItem || {};
      return {
        ...item,
        // id: item._id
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

  async checkExist(item): Promise<Boolean> {
    if (!item) return true;
    const existM = await this.model.findById(item._id).lean();
    if (existM) {
      return true;
    }
    return false;
  }

  async push(item: CreateDto) {
    if (true === await this.checkExist(item)) {
      return {
        ...(item || {}),
        msg: "data has exist",
        status: "fail",
        fail: true,
      };
    }
    const m = new this.model(item);
    const data = await m.save();
    return {
      ...data['_doc'],
      msg: "data saved",
      status: "pass",
      fail: false,
    };
  };

  async update(item: CreateDto): Promise<Dto> {
    const id = item['_id'] || null;
    if (!id) return;
    return this.model.findByIdAndUpdate(id, item).exec();
  };

  async remove(item): Promise<Dto> {
    return this.model.findOneAndDelete(item).exec();
    // return this.model.findOneAndRemove(item).exec();
  };

  async removeById(id: string): Promise<Dto> {
    return this.model.findByIdAndDelete(id).exec();
  };

  async removes(_filter = null): Promise<any> {
    return this.model.deleteMany(_filter).exec();
  };

  async removeAll(): Promise<any> {
    return this.removes();
  };

}