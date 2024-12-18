import { Mongoose, Document } from "mongoose";
import { DB_PROVIDE } from "@/helper";

export const stringType = { type: String, default: null };
export const numberType = { type: Number, default: 0 };
export const objectType = { type: Object, default: {} };
export const booleanType = (val?) => ({ type: Boolean, default: val || true });

export const Types = {
  string: stringType,
  number: numberType,
  object: objectType,
  boolean: booleanType,
}

export const enable = Types.boolean();
export const description = Types.string;

export class MongoProvide {
  readonly name: String;
  readonly inject: Array<String>;
  readonly provide: String;
}

export class MongoCreateDto {

}

export class MongoDto extends Document {
  public id: String
}

export const CreateMongoProvide = (connectName, schemaStructure) => {
  const name = `${connectName.toUpperCase()}_MODEL`;
  return {
    name,
    inject: [DB_PROVIDE.MONGODB],
    provide: `${name}`,
    useFactory: (mongoose: Mongoose) => mongoose.model(connectName, new mongoose.Schema({
      created: { type: Date, default: Date.now() },
      updated: { type: Date, default: Date.now() },
      createdBy: { type: String, default: null },
      updatedBy: { type: String, default: null },
      ...schemaStructure
    })),
  }
}
