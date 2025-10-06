class BaseUI {
  constructor(dataRepository) {
    this.dataRepository = dataRepository;
  }

  render() {
    throw new Error('Method "render()" must be implemented.');
  }
}

export { BaseUI };