import { UserDatabase } from "../util/user-database.js";
import { UserRepository } from "../repository/user-repository.js";

import { CreateUserService } from "../service/crete-user-service.js";
import { ListUsersService } from "../service/list-users-service.js";

class UserFactory {
  constructor() {
    this.userDatabase = new UserDatabase();
  }

  async createUserService() {
    const databaseConnection = await this.userDatabase.connect();
    const userRepository = new UserRepository(databaseConnection);
    const createUserService = new CreateUserService(userRepository);

    return createUserService;
  }

  async listUsersService() {
    const databaseConnection = await this.userDatabase.connect();
    const userRepository = new UserRepository(databaseConnection);
    const listUsersService = new ListUsersService(userRepository);

    return listUsersService;
  }
}

export { UserFactory };
