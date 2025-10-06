import { createInterface } from "readline";

import { CreateItemService } from "./service/create-item-service.js";
import { FindAllItemsService } from "./service/find-all-items-service.js";

const createItemService = new CreateItemService();
const findAllItemsService = new FindAllItemsService();

const readlineInterface = createInterface({
  input: process.stdin,
  output: process.stdout,
});

const options = [
  {
    id: 1,
    label: "1 - Criar Item",
  },
  {
    id: 2,
    label: "2 - Listar Itens",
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
        const item = {
          name: "Jhones Jhonatas",
          email: "jhones.jhonatas@outlook.com.br",
        };

        const createdItem = await createItemService.execute(item);
        console.log("Item criado:", createdItem);
        break;
      }

      case "2": {
        const items = await findAllItemsService.execute();
        console.log("Itens encontrados:", items);
        break;
      }

      case "3":
        console.log("Saindo...");
        readlineInterface.close();
        return;

      default:
        console.log("Opção inválida");
    }

    showMenu();
  });
}

showMenu();
