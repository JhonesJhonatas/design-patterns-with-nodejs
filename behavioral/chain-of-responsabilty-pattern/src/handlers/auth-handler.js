import { BaseHandler } from './base-handler.js'

class AuthHandler extends BaseHandler {
  handle(item) {
    const validData = { email: 'jhones.jhonatas@outlook.com.br', password: '12312312' };

    if (item.email !== validData.email || item.password !== validData.password) {
      return {
        message: "Unauthorized",
        status: 401
      };
    }

    return super.handle(item);
  }
}

export { AuthHandler };
