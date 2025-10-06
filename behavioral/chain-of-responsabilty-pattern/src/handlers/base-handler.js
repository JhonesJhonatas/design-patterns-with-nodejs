class BaseHandler {
  setNext(handler) {
    this.nextHandler = handler;
    return handler;
  }

  handle(item) {
    if (this.nextHandler) {
      return this.nextHandler.handle(item);
    }

    return null;
  }
}

export { BaseHandler };
