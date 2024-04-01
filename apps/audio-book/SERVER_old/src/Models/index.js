const { MCommon } = require("./MCommon");
const { Role, Permission, RolePermission, Menu, RoleMenu, Topic, Post } = require("../entities");
const MUser = require("./MUser");
const { debug, removeUnicode, successJson } = require('../Consts')

class MRole extends MCommon {
  constructor() {
    super(Role);
  }
}

class MPermission extends MCommon {
  constructor() {
    super(Permission);
  }
}

class MRolePermission extends MCommon {
  constructor() {
    super(RolePermission);
  }
}

class MMenu extends MCommon {
  constructor() {
    super(Menu);
  }

  async getAll(parentId = null) {
    const menus = await super.getAll({ parentId });
    let subMenus = menus.map(m => {
      let subs = this.getAll(m._id);
      return {
        ...m,
        subs: subs.length > 0 ? subs : null,
        hasSub: subs.length > 0
      };
    });
    return subMenus;
  }

}

class MRoleMenu extends MCommon {
  constructor() {
    super(RoleMenu);
  }
}

class MTopic extends MCommon {
  constructor() {
    super(Topic);
  }

  getSubTopics(rawTopics, parentId) {
    const mainTopics = rawTopics.filter(topic => parentId === topic.parentId);
    const datas = mainTopics.map(topic => {
      const subs = this.getSubTopics(rawTopics, topic.id)
      return {
        ...topic,
        subs: subs.length > 0 ? subs : undefined,
      }
    });
    return datas;
  }

  async getTopiAsMenu() {
    const select = {
      _id: 1,
      name: 1,
      code: 1,
      parentId: 1,
      thumbnail: 1,
      active: 1,
      hasSub: 1
    };
    const rawTopics = await this.getAll(null, select);
    const datas = this.getSubTopics(rawTopics, null);
    return datas;
  }

  async getAllChildenTopic() {
    const allChildenTopics = this.getAll({
      parentId: {
        $ne: null
      }
    }, {
      name: 1,
      code: 1,
      _id: 1
    });
    return allChildenTopics;
  }

  async push(item) {
    const parentTopic = await this.getById(item.parentId);
    item.code = removeUnicode(`${parentTopic?.code || ''} ${item.name}`).trim().replace(/ /g, "-").replace(/--/g, "");
    return super.push(item);
  };

  async checkExist(item) {
    let existItem = super.checkExist(item);
    if (true === existItem) return true;
    existItem = await this.M.findOne({
      parentId: item.parentId,
      code: item.code,
    }).exec();
    return existItem ? true : false;
  }

  async getByCode(topicCode) {
    const data = await this.M.findOne({ code: topicCode });
    return data;
  }

  async getPage(page, size, filter = {}){
    const datas = await this.getTopiAsMenu();
    return {
      datas,
      total: datas.length,
      totalPage: 1,
    }
  }

}

class MPost extends MCommon {
  constructor() {
    super(Post);
    this.selectNomal = {
      name: 1, _id: 1, title: 1, keys: 1,
      thumbnail: 1, content: 1,
      description: 1, topicId: 1,
      updated: 1
    };

  }

  async getNewPost() {
    const date = new Date(Date.now() - 8640000 * 90);
    const startTime = date.toUTCString();
    const datas = await this.M.find({
      updated: {
        $gte: startTime
      }
    })
      .select(this.selectNomal)
      .limit(10)
      .skip(0)
      .lean();
    return datas;
  }

  async getHiglight() {
    const datas = await this.M.find()
      .sort({ viewed: 1 })
      .select(this.selectNomal)
      .limit(10)
      .skip(0)
      .lean();
    return datas;
  }

  async getByTopic(topicId, page, size) {
    const datas = this.M.find({
      topicId
    })
      .limit(size)
      .skip(size * (page - 1))
      .lean();
    return datas;
  }

}

module.exports = {
  MUser,
  MRole: new MRole(),
  MPermission: new MPermission(),
  MRolePermission: new MRolePermission(),
  MMenu: new MMenu(),
  MRoleMenu: new MRoleMenu(),
  MTopic: new MTopic(),
  MPost: new MPost()
}

const setDefaultRole = () => {
  const roles = ['administrator', 'admin', 'sub_admin', 'client'];
  const M = new MRole();
  // M.removeAll();
  roles.forEach(role => {
    M.add({
      name: role,
      value: 0
    })
  });
}

const setDefaultPermission = () => {
  const permissions = ['admin', 'adminview', 'admin_view_root_menu',
    'admin_view_system_menu', 'read_file_server', 'edit_file_server'];
  const M = new MPermission();
  // M.removeAll();
  permissions.forEach(p => {
    M.add({
      name: p,
      value: 0
    })
  })
}

const setDefault = () => {
  setDefaultRole();
  setDefaultPermission();
}
// setDefault();
