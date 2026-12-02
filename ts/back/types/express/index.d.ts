import type UserModel from '../../models/user';

declare global {
  namespace Express {
    interface User extends UserModel {}
  }
}
