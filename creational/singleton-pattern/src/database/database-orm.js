class DatabaseORM {
  constructor() {
    if(DatabaseORM.instance) {
      return DatabaseORM.instance;
    }
    
    DatabaseORM.instance = this;
    this.data = [];
  }

  async create(item) {
    await this.sleep(200);
    this.data.push(item);
    return item;
  }

  async findAll() {
    await this.sleep(200);
    return this.data;
  }

  async sleep(ms) {
    return new Promise((resolve) => setTimeout(resolve, ms));
  }
}

export { DatabaseORM };
