import { BaseHandler } from './base-handler.js'

class ShowInfoHandler extends BaseHandler {
  handle(item) {
    console.log({
      message: "Congratulations! You have access.",
      status: 200,
      data: {
        name: item.name,
        email: item.email,
        role: item.role
      }
    })
  }
}

export { ShowInfoHandler };
