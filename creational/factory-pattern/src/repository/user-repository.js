class UserRepository {
  constructor(userDatabase){
    this.userDatabase = userDatabase
  }

  async create(user){
    return this.userDatabase.create(user)
  }

  async find(){
    return this.userDatabase.find()
  }

  async delete(id){
    return this.userDatabase.delete(id)
  }

  async update(id, user){
    return this.userDatabase.update(id, user)
  }
}

export {
  UserRepository
}
