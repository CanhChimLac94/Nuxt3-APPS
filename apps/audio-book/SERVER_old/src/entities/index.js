require('./common-load')(filePath = './common-variable');

const User = Entity("User", {
  userName: stringType,
  fullName: stringType,
  email: stringType,
  password: stringType,
  active: booleanType(),
  codeAuthentication: stringType,
  info: objectType,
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
  description,
  uid: stringType,
  keys: stringType,
  type: stringType,
  title: stringType,
  viewed: numberType,
  content: stringType,
  topicId: stringType,
  channel: stringType,
  thumbnail: stringType,
  curentViewer: numberType,
  integrationId: stringType,
  isPin: booleanType(false),
  isHot: booleanType(false),
  metaData: objectType,
});

const setDefault = () => {

}

module.exports = {
  User,
  Role, Permission, RolePermission,
  Menu, RoleMenu,
  Topic, Post,
}