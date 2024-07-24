import { Injectable, Inject } from "@nestjs/common";
import { Model } from 'mongoose';
import { MongoService } from "@/common/sercives/mongodb.service";
import { RoleProvider, PermissionProvider, RolePermissionProvider } from "../connectors/roleAndPermission.connector";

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
    @Inject(PermissionProvider.name) private readonly pModel: Model<any>,
  ) {
    super(pModel);
  }
}

@Injectable()
export class RolePermissionService extends MongoService {
  constructor(
    @Inject(RolePermissionProvider.name) private readonly rpModel: Model<any>,
  ) {
    super(rpModel);
  }
}
