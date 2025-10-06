import { BaseHandler } from './base-handler.js'

class RoleHandler extends BaseHandler {
  handle(item) {
    const validData = { role: 'admin' };

    if (item.role !== validData.role) {
      return {
        message: "Unauthorized",
        status: 401
      };
    }

    return super.handle(item);
  }
}

export { RoleHandler };
