import { Injectable, Inject } from "@nestjs/common";
import { Model } from 'mongoose';
import { MongoService } from "@/common/sercives/mongodb.service";
import { User, UserProvider } from "../connectors/user.connector";
import { getEncodePassword } from "@/helper";

const user = (userName, fullName, pass) => ({
  userName, fullName,
  email: "canhchimlac.94@gmail.com",
  password: getEncodePassword(pass),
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
    return null;
    // return this.userModel.findOne({
    //   $or: [
    //     { userName: userName },
    //     { email: userName }
    //   ]
    // }, "", null).lean();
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
