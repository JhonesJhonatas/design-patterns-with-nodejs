import { BaseUI } from "./base-ui.js";

class ConsoleUI extends BaseUI {
  async render() {
    console.table(await this.dataRepository.listData());
  }
}

export { ConsoleUI };
