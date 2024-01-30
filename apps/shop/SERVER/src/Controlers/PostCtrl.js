const { MTopic, MPost } = require("../Models");
const { errorJson: error, successJson: success, debug } = require("../Consts")
const { CommomCtrl } = require("./CommonCtrl")

class PostCtrl extends CommomCtrl {
  constructor() {
    super();
    this.getTopics = this.getTopicAsMenu;
  }

  async getTopicAsMenu(req, res, next) {
    const datas = await MTopic.getTopiAsMenu();

    return success(res, datas);
  }

  async getAllTopics(req, res, next) {
    const datas = await MTopic.getAll();
    return success(res, datas);
  }

  async getFromChannel(req, res, next) {
    return success(res, []);
  }

  async getTags(req, res, next) {
    const datas = await MTopic.getAllChildenTopic();
    return success(res, datas);
  }

  async getNewPost(req, res, next) {
    const datas = await MPost.getNewPost();
    return success(res, datas);
  }

  async getHiglight(req, res, next) {
    const datas = await MPost.getHiglight();
    return success(res, datas);
  }

  async getList(req, res, next) {
    const { page, size } = req.query;
    const { topicCode } = req.params;
    const topic = await MTopic.getByCode(topicCode);
    const filter = !topic ? {} : {
      topicId: topic._id
    };
    const rawDatas = await MPost.getPage(page, size || 10, filter);
    const datas = rawDatas.datas.map(topic => ({
      ...topic,
      topicCode: topicCode || "chi-tiet"
    }));
    return success(res, {
      ...rawDatas,
      datas
    });
  }

  async getDetail(req, res, next) {
    const { postId } = req.params;
    const post = await MPost.getById(postId);
    const topic = await MTopic.getById(post.topicId);
    let topicName = topic.name;
    if (topic.parentId) {
      const parentTopic = await MTopic.getById(topic.parentId);
      topicName = `${parentTopic.name}-${topicName}`;
    }
    return success(res, {
      ...post,
      topicCode: topic.code,
      topicName
    });
  }

}

// MPost.getNewPost();

module.exports = new PostCtrl()