import { randomUUID } from "node:crypto"

class UserDatabase {
  users = []

  async connect(){
    await this.sleep(500)
    return Promise.resolve(this)
  }

  async create(user){
    const userToCreate = {
      id: randomUUID(),
      ...user
    }

    this.users.push(userToCreate)
    
    await this.sleep(500)
    return Promise.resolve(userToCreate)
  }

  async find(){
    await this.sleep(500)
    return Promise.resolve(this.users)
  }

  async delete(id){
    const userToDelete = this.users.findIndex(user => user.id === id)

    if(userToDelete === -1){
      return Promise.reject(new Error('User not found'))
    }

    this.users.splice(userToDelete, 1)
    
    await this.sleep(500)
    return Promise.resolve()
  }

  async update(id, user){
    const userToUpdate = this.users.findIndex(user => user.id === id)

    if(userToUpdate === -1){
      return Promise.reject(new Error('User not found'))
    }

    this.users[userToUpdate] = {
      ...this.users[userToUpdate],
      ...user
    }

    await this.sleep(500)
    return Promise.resolve(this.users[userToUpdate])
  }

  async sleep(ms){
    return new Promise(resolve => setTimeout(resolve, ms))
  }
}

export {
  UserDatabase
} 