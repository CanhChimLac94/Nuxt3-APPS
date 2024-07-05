export class CreateUserDto {
  userName: string;
  fullName: number;
  email: string;
  password: string;
  active: boolean;
  codeAuthentication: string;
  info: Object;
}
