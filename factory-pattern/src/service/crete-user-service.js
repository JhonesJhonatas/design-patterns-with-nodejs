class CreateUserService {
  constructor(userRepository){
    this.userRepository = userRepository
  }

  async execute(user){
    return this.userRepository.create(user)
  }
}

export {
  CreateUserService
}