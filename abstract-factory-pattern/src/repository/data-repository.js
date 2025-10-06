import { data } from '../data/data.js'

class DataRepository {
  constructor() {
    this.data = data;
  }

  async listData() {
    return this.data;
  }
}

export { DataRepository };
