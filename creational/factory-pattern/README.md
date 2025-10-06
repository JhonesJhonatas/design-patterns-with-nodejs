
# Factory Pattern — explicação e aplicação no projeto

Este projeto demonstra o uso do Factory Pattern (padrão de projeto "Fábrica") em uma pequena aplicação Node.js que cria e lista usuários. O objetivo deste README é explicar o que é o padrão, qual o contrato/forma de uso adotado aqui e mapear os arquivos do projeto que implementam cada responsabilidade.

## O que é o Factory Pattern

O Factory Pattern é um padrão de criação que centraliza a lógica de instanciamento de objetos em uma fábrica (factory). Em vez de criar objetos diretamente usando `new` em vários pontos do código, delegamos essa responsabilidade a uma função ou objeto (a fábrica). Benefícios principais:

- Isolamento da lógica de criação (encapsula complexidade)
- Facilita a troca de implementações/variantes sem alterar consumidores
- Melhora testabilidade (mock/spy na fábrica)
- Promove a separação de responsabilidades

Existem variações: Simple Factory (função que cria), Factory Method (método em classes) e Abstract Factory (famílias de objetos). Neste projeto usamos uma fábrica simples para construir objetos usuário prontos para serem persistidos.

## Contrato / forma usada aqui

- Entrada: dados primários do usuário (por exemplo: nome, email)
- Saída: um objeto usuário (com campos padronizados) pronto para enviar ao repositório
- Erros: validação simples (p. ex. campos obrigatórios) deve ser tratada pela camada de serviço antes de persistir

Edge cases considerados:

- Dados incompletos (nome/email ausente) — deve ser validado na camada de serviço
- IDs duplicados — responsabilidade do repositório / camada de persistência
- Persistência falha — serviço deve receber e propagar erro de forma clara

## Como o padrão está aplicado neste projeto

Estrutura relevante (relativa a `src/`):

- `factory/user-factory.js` — contém a fábrica que cria/normaliza objetos `user` antes da persistência.
- `repository/user-repository.js` — abstrai a persistência (leitura/gravação) de usuários. O serviço usa o repositório para salvar/listar.
- `service/crete-user-service.js` — serviço responsável por orquestrar a criação de um usuário: validar input, pedir a fábrica para criar o objeto e chamar o repositório para persistir.
- `service/list-users-service.js` — serviço que solicita ao repositório a lista de usuários.
- `util/user-database.js` — armazenamento em memória (simula um banco de dados). Arquivo responsável pelos dados reais usados pelo repositório.
- `index.js` — ponto de entrada que demonstra o fluxo (criar usuários e listar).

Responsabilidades resumidas:

- Fábrica (`user-factory.js`): construir/formatar o objeto `user` (ex.: gerar `id`, normalizar campos, adicionar timestamps se necessário).
- Serviço (`create-user-service.js`, `list-users-service.js`): regras de negócio e validação mínima; orquestra chamadas entre fábrica e repositório.
- Repositório (`user-repository.js`): salvar/recuperar usuários da `user-database`.
- Util (`user-database.js`): representa o armazenamento em memória (array/lista) usado para persistência temporária.

### Fluxo de criação de usuário (exemplo)

1. Camada externa (por ex. `index.js`) chama o serviço de criação com os dados do usuário.
2. O serviço valida os dados (p.ex. campos obrigatórios).
3. O serviço chama a `user-factory` para construir o objeto usuário final (gerar `id`, normalizar, etc.).
4. O serviço chama o `user-repository` para persistir o objeto.
5. O repositório delega ao `user-database` (armazenamento em memória) e retorna o resultado.

Esse fluxo mantém a criação encapsulada na fábrica: se no futuro decidirmos gerar IDs de outra forma, adicionar criptografia, ou mudar campos, a alteração fica centralizada.

## Como executar (rápido)

Se você tem Node.js instalado, do diretório do projeto rode:

```bash
npm run dev
```

## Conclusão

O Factory Pattern, neste projeto, serve para centralizar a criação/normalização de objetos usuário antes da persistência. A separação entre fábrica, serviço e repositório torna o código mais modular, fácil de testar e de estender.

