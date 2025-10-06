import { createInterface } from "readline";

import { UserFactory } from "./factory/user-factory.js";

const userFactory = new UserFactory();

const createUserService = await userFactory.createUserService();
const listUsersService = await userFactory.listUsersService();

const readlineInterface = createInterface({
  input: process.stdin,
  output: process.stdout,
});

const options = [
  {
    id: 1,
    label: "1 - Criar usuário",
  },
  {
    id: 2,
    label: "2 - Listar usuários",
  },
  {
    id: 3,
    label: "3 - Sair",
  },
];

function showMenu() {
  console.log("\nSelecione uma opção:");
  options.forEach(({ label }) => console.log(label));

  readlineInterface.question("\nOpção: ", async (option) => {
    switch (option.trim()) {
      case "1": {
        const user = {
          name: "Jhones Jhonatas",
          email: "jhones.jhonatas@outlook.com.br",
        };

        const createdUser = await createUserService.execute(user);
        console.log("Usuário criado:", createdUser);
        break;
      }

      case "2": {
        const users = await listUsersService.execute();
        console.log("Usuários encontrados:", users);
        break;
      }

      case "3":
        console.log("Saindo...");
        readlineInterface.close();
        return; // encerra aqui
      default:
        console.log("Opção inválida");
    }

    // volta a mostrar o menu
    showMenu();
  });
}

// inicia o loop
showMenu();
