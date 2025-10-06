class ListUsersService {
  constructor(userRepository) {
    this.userRepository = userRepository;
  }

  async execute() {
    const users = await this.userRepository.find();
    return users;
  }
}

export {
  ListUsersService
}