import { Injectable, Inject } from "@nestjs/common";
import { Model } from 'mongoose';
import { MongoService } from "@/common/sercives/mongodb.service";
import {
  RoleProvider, PermissionProvider, RolePermissionProvider,
  Permisson
} from "../connectors/roleAndPermission.connector";

@Injectable()
export class RolePermissionService extends MongoService {
  constructor(
    @Inject(RolePermissionProvider.name) private readonly rpModel: Model<any>,
  ) {
    super(rpModel);
  }
}

@Injectable()
export class RoleService extends MongoService {
  constructor(
    @Inject(RoleProvider.name) private readonly roleModel: Model<any>,
  ) {
    super(roleModel);
  }
}

@Injectable()
export class PermissionService extends MongoService {

  constructor(
    @Inject(PermissionProvider.name) private readonly pModel: Model<Permisson>,
    private readonly rolePermissionService:RolePermissionService
  ) {
    super(pModel);
  }

  async getPermissionByRole(roleId: string): Promise<Permisson[]> {
    const permisionIds = this.rolePermissionService.getAll({
      roleId,
      enable: true
    }).then(datas => datas.map(item => item.permisionId));
    return this.getAll({ id: permisionIds });
  }

}
