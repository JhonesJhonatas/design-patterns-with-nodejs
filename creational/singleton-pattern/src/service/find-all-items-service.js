import { DatabaseORM } from "../database/database-orm.js";

class FindAllItemsService {
  constructor(){
    this.databaseORM = new DatabaseORM();
  }

  async execute() {
    return this.databaseORM.findAll();
  }
}

export { FindAllItemsService };