import { UIFactory } from './factory/ui-factory.js';

const platform = globalThis.window ? 'web' : 'terminal';

const uiFactory = new UIFactory(platform);

uiFactory.getUI().render();