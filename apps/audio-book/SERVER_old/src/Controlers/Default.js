const setingDefault = false;
const { MTopic, MPost } = require('../Models');
const { debug } = require("../Consts")

const insertTopics = async () => {
  MTopic.removeAll();
  const { TOPICS } = require('../Consts/topics');
  // debug(TOPICS); return;
  const insertTopic = async (topic) => {
    const subs = topic.subs || [];
    topic.created = undefined;
    topic.updated = undefined;
    topic.subs = undefined;
    const newTopic = await MTopic.add(topic);
    // debug(newTopic); return;
    subs.forEach(topic => {
      topic.parentId = newTopic._id;
      insertTopic(topic);
    })
  }
  for (let index = 0; index < TOPICS.length; index++) {
    const topic = TOPICS[index];
    topic.parentId = null;
    await insertTopic(topic);
  }
  // insertTopic(TOPICS[0]);
  debug("Done: ", "Insert default topics compeleted!")
}

const insertPosts = async () => {
  MPost.removeAll();
  const { POSTS } = require("../Consts/posts");
  const topic = await MTopic.getByCode('tin-tuc-viet-nam');
  // console.log({ topic });
  for (let index = 0; index < POSTS.length; index++) {
    const post = POSTS[index];
    post.topicId = topic._id.toString();
    post.thumbnail = post.img_path;
    MPost.add(post);
  }
}

const runDefault = async () => {
  await insertTopics();
  insertPosts();
}

if (true === setingDefault)
  runDefault();
