import { DatabaseORM } from "../database/database-orm.js";

class CreateItemService {
  constructor(){
    this.databaseORM = new DatabaseORM();
  }

  async execute(item) {
    return await this.databaseORM.create(item);
  }
}

export { CreateItemService };