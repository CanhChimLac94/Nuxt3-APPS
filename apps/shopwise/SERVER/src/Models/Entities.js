const db = require("../database/mongo")

const _common = {
  // id: { type: String, default: '' },
  created: { type: Date, default: Date.now() },
  updated: { type: Date, default: Date.now() },
  createdBy: { type: String, default: null },
  updatedBy: { type: String, default: null },
}

const stringType = { type: String, default: null };
const numberType = { type: Number, default: 0 };
const booleanType = (dval) => ({ type: Boolean, default: dval || true });

const enable = booleanType();
const description = stringType;

// module.exports = (_connection, _entity) => db.mongoose.model(`tbl${_connection}s`, new db.Schema({
//   ..._common,
//   ..._entity,
// }));

const Entity = (_connection, _entity) => {
  return db.mongoose.model(`tbl${_connection}s`, new db.Schema({
    ..._common,
    ..._entity,
  }));
};

const commonRolePermission = {
  name: stringType,
  value: stringType,
  description,
}

const User = Entity("User", {
  userName: stringType,
  fullName: stringType,
  email: stringType,
  password: stringType,
  active: booleanType(),
  codeAuthentication: stringType,
  info: { type: Object, default: {} },
});

const Role = Entity("Role", {
  ...commonRolePermission
});

const Permission = Entity("Permission", {
  ...commonRolePermission
});

const RolePermission = Entity("RolePermission", {
  permissionId: stringType,
  roleId: stringType,
  enable,
  description,
});

const Menu = Entity("Menu", {
  /**
   * Loại menu
   * 0: Trang admin
   * 1: Trang chủ
   * 2: khác
  */
  type: numberType,
  order: numberType,
  parentId: stringType,
  hasSub: booleanType(false),
  link: stringType,
  name: stringType,
  displayName: stringType,
  icon: stringType,
  enable,
  description,
});

const RoleMenu = Entity("RoleMenu", {
  roleId: stringType,
  menuId: stringType,
  description,
});

const Topic = Entity("Topic", {
  name: stringType,
  code: stringType,
  parentId: stringType,
  hasSub: booleanType(false),
  thumbnail: stringType,
  type: stringType,
  active: booleanType(true),
  description,
});

const Post = Entity("Post", {
  uid: stringType,
  topicId: stringType,
  title: stringType,
  type: stringType,
  thumbnail: stringType,
  description,
  content: stringType,
  keys: stringType,
  viewed: numberType,
  curentViewer: numberType,
  integrationId: stringType,
  channel: stringType,
  isPin: booleanType(false),
  isHot: booleanType(false),
});

// const Permission = Entity("Permission", {

// });

const setDefault = () => {

}

module.exports = {
  User,
  Role, Permission, RolePermission,
  Menu, RoleMenu,
  Topic, Post,
}