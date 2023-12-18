const Models = require('../Models');
// const Entities = require('../Models/Entities');
const { upercaseLastLeter, errorJson: error, successJson: success, debug } = require("../Consts");

const getModel = (req) => {
  const { ctrl } = req.params;
  const M = Models[`M${upercaseLastLeter(ctrl)}`];
  return M;
}

const allDatas = async (req, res, next) => {
  const M = getModel(req);
  const datas = await M.getAll();
  return success(res, datas);
  // return res.json(datas);
}

const getPage = async (req, res, next) => {
  const M = getModel(req);
  const { page, size, search: fillter } = req.body;
  const datas = await M.getPage(page, size, fillter);
  return success(res, datas);
  // return res.json(datas);
}

const update = async (req, res, next) => {
  const M = getModel(req);
  const { entity } = req.body;
  const data = M.update(entity);
  return success(res, data, 'update success');
}

const create = async (req, res, next) => {
  const M = getModel(req);
  const { entity } = req.body;
  const data = await M.push(entity);
  return success(res, data, 'create success');
}

const removes = async (req, res, next) => {
  const M = getModel(req);
  const { params: filler } = req;
  const data = await M.removes(filler);
  return success(res, data, 'remove item success');
}

class CommomCtrl{
  constructor(){
    this.getModel = getModel;
    this.allDatas = allDatas,
    this.getPage = getPage,
    this.update = update,
    this.create = create,
    this.removes = removes;
  }
}

module.exports = {
  allDatas, getPage,
  update, create, removes,
  CommomCtrl
}
