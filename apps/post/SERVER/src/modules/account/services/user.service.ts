import { Injectable, Inject } from "@nestjs/common";
import { Model } from 'mongoose';
import { MongoService } from "@/common/sercives/mongodb.service";
import { User, UserProvider } from "../connectors/user.connector";

const bcrypt = require('bcrypt');
const salt = bcrypt.genSaltSync(11);
const user = (userName, fullName, pass) => ({
  userName, fullName,
  email: "canhchimlac.94@gmail.com",
  password: bcrypt.hashSync(pass, salt),
})

@Injectable()
export class UserService extends MongoService <any, User>{

  constructor(
    @Inject(UserProvider.name) private readonly userModel: Model<User>,
  ) {
    super(userModel);
  }

  async checkExist(item) {
    let existU: any = await super.checkExist(item);
    if (true === existU) return existU;
    const { userName, email } = item;
    existU = await this.model.find({
      $or: [{ userName }, { email }]
    }).exec();
    if (existU.length > 0) return true;
    return false;
  }

  async getUserByName(userName): Promise<User> {
    return this.userModel.findOne({
      $or: [
        { userName: userName },
        { email: userName }
      ]
    }, "", null).lean();
  }

  async setDefault() {
    const result = [];
    ([
      user('administrator', 'Trần Văn Dũng-administrator', "canhchimlac@94"),
      user('admin', 'Trần Văn Dũng-admin', "canhchimlac@94"),
    ]).forEach(u => {
      result.push(this.push(u));
    });
    return Promise.all(result);
  }

}
