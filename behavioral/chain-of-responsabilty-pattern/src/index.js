import { AuthHandler } from "./handlers/auth-handler.js";
import { RoleHandler } from "./handlers/role-handler.js";
import { ShowInfoHandler } from "./handlers/show-info-handler.js";

const authHandler = new AuthHandler();
const roleHandler = new RoleHandler();
const showInfoHandler = new ShowInfoHandler();

authHandler.setNext(roleHandler).setNext(showInfoHandler);

const users = [
  { name: 'Jhonatas', email: 'jhones.jhonatas@outlook.com.br', password: '12312312', role: 'admin' },
  { name: 'Jhonatas', email: 'jhones.jhonatas@outlook.com.br', password: '12312312', role: 'user' },
  { name: 'Raquel', email: 'raquel@gmail.com', password: 'password123', role: 'user' }
]

for (const user of users) {
  console.log('-------------------');
  console.log('User:', user);
  const result = authHandler.handle(user);
  console.log('Result:', result);
  console.log('------------------- \n');
}