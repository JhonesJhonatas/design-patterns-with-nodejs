import { DataRepository } from '../repository/data-repository.js';

import { WebUI } from '../ui/web-ui.js';
import { ConsoleUI } from '../ui/console-ui.js';

class UIFactory {
  constructor(platform) {
    this.platform = platform;
  }

  getUI(){
    const dataRepository = new DataRepository();

    if (this.platform === 'web') return new WebUI(dataRepository);
    if (this.platform === 'terminal') return new ConsoleUI(dataRepository);
  }
}

export {
  UIFactory
}