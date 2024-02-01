const db = require("../database/mongo")

const stringType = { type: String, default: null };
const numberType = { type: Number, default: 0 };
const booleanType = (dval) => ({ type: Boolean, default: dval || true });
const objectType = { type: Object, default: {} };
const dateType = { type: Date, default: Date.now() }

const enable = booleanType();
const description = stringType;
const _common = {
  created: dateType,
  updated: dateType,
  createdBy: stringType,
  updatedBy: stringType,
}
const commonRolePermission = {
  name: stringType,
  value: stringType,
  description,
}

const Entity = (_connection, _entity) => {
  return db.mongoose.model(`tbl${_connection}s`, new db.Schema({
    ..._common,
    ..._entity,
  }));
};

const _exports = {
  stringType, numberType, booleanType, objectType,
  dateType,
  _common,
  enable, description, commonRolePermission,
  Entity,
}
module.exports = _exports;
