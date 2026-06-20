# Painel de cadastro - Frontend

Interface web em React com tailwind para cadastro de carros, motos e marcas de roupa, consumindo a API REST do projeto [tarefa_04_full_stack](https://github.com/erika-bs/tarefa_04_full_stack).

## Pré-requisitos

- Docker instalado e em execução

Não é necessário ter Node.js instalado na máquina, pois o build acontece dentro do container.

## 1. Clonando os repositórios

Este frontend depende da API do backend para funcionar. 

Clone os dois repositórios **na mesma pasta pai**, um do lado do outro:

```bash
mkdir projeto-fullstack
cd projeto-fullstack

git clone https://github.com/erika-bs/tarefa_04_full_stack.git
git clone https://github.com/erika-bs/p2_fullstack.git
```

Ao final, a estrutura de pastas deve ficar assim:

![estrutura pastas](imgs/pastas.png)

Essa organização é importante, pois o `docker-compose.yml` do frontend referencia o backend pelo caminho `../tarefa_04_full_stack`.

## 2. Configurando o backend

Entre na pasta do backend e configure o `.env`:

Abra o `.env` e defina:
- `MYSQL_PASSWORD`: uma senha de sua escolha
- `JWT_SECRET`: uma string aleatória longa 

Mais detalhes sobre o backend estão no [README do próprio repositório](https://github.com/erika-bs/tarefa_04_full_stack).

## 3. Configurando o frontend

Volte para a pasta do frontend e configure o `.env`:

O valor padrão já aponta para a API local: VITE_API_URL=http://localhost:3000

Não é necessário alterar, a menos que a API esteja rodando em outro endereço.

## 4. Rodando os dois projetos juntos

Ainda dentro de `p2_fullstack`, suba todos os serviços (frontend, API, MongoDB e MySQL) com:

```bash
docker-compose up --build
```

Esse comando builda as imagens e sobe 4 containers:

| Serviço | Descrição | Porta |
|---|---|---|
| `frontend` | Interface React servida via Nginx | `8080` |
| `backend` | API REST (Node/Express) | `3000` |
| `mongodb` | Banco de dados de carros, motos e marcas | `27017` |
| `mysql` | Banco de dados de usuários/autenticação | `3306` |

![containers docker](imgs/docker.png)

A aplicação estará disponível em:
- **Frontend**: http://localhost:8080
- **API**: http://localhost:3000 (não possui rota raiz)
- **Documentação Swagger**: http://localhost:3000/docs

## 5. Criando o primeiro usuário

O sistema não vem com nenhum usuário pré-cadastrado. 
Como a interface não tem tela de cadastro pública (apenas administradores podem criar usuários), o primeiro acesso precisa ser feito pelo Swagger:

1. Acesse http://localhost:3000/docs
2. Abra a rota **POST /auth/register**
3. Clique em **"Try it out"** e preencha o corpo da requisição:

```json
{
  "nome": "Admin",
  "email": "admin@teste.com",
  "senha": "Senha12345",
  "role": "admin"
}
```

4. Clique em **"Execute"**, deve retornar status `201`

Com esse usuário criado, acesse http://localhost:8080/login e entre normalmente. 

Usuários adicionais podem ser criados pela própria interface, na tela **Usuários** (visível apenas para administradores).

## Funcionalidades

- Autenticação via JWT, com sessão mantida no navegador
- Rotas protegidas por papel (`admin` / `user`)
- CRUD completo de carros, motos e marcas de roupa
- Gestão de usuários (somente administradores)
- Busca local em cada listagem

## Fazendo login

Acesse: http://localhost:8080 e digite o email e a senha criados via Swagger

![tela login](imgs/login.png)

Após fazer o login, você cairá na tela de carros:

![tela inicial](imgs/tela_inicial.png)


## Cadastrando, editando e excluindo carros

Verifique se esta na aba de carros e clique no botão "Novo carro" para realizar o cadastro.

![tela carro](imgs/carros.png)

Após clicar no botão, preencha os campos com os dados e clique em salvar.

![cadastrar carro](imgs/salvar_carro.png)

Se estiver tudo ok, você verá essa mensagem de sucesso:

![carro salvo com sucesso](imgs/carro_salvo.png)

Para editar, clique no botão de editar e altere os dados desejados:

![editar carro](imgs/editar_carro.png)

Mudando a cor do carro de preto para verde.

![editar carro](imgs/alterar_carro.png)

![carro editado com sucesso](imgs/carro_editado.png)

Para exlcluir, escolha o modelo desejado e clique no botao excluir.

![excluir carro](imgs/excluir_carro.png)

Confirme a exlusão:

![confirmar excluir carro](imgs/confirmar_exclusao_carro.png)

![carro exlcuido com sucesso](imgs/carro_deletado.png)

## Cadastrando, editando e excluindo motos

Vá até a aba de motos e clique no botão "Nova moto" para realizar o cadastro.

![tela motos](imgs/motos.png)

Após clicar no botão, preencha os campos com os dados e clique em salvar.

![cadastrar moto](imgs/salvar_moto.png)

Se estiver tudo ok, você verá essa mensagem de sucesso:

![moto salva com sucesso](imgs/moto_salva.png)

Para editar, clique no botão de editar e altere os dados desejados:

![editar moto](imgs/editar_moto.png)

Mudando o ano da moto de 2019 para 2021.

![editar moto](imgs/alterar_moto.png)

![moto editada com sucesso](imgs/moto_editada.png)

Para excluir, escolha o modelo desejado e clique no botao excluir.

![excluir moto](imgs/excluir_moto.png)

Confirme a exlusão:

![confirmar excluir moto](imgs/confirmar_exclusao_moto.png)

![moto deletada com sucesso](imgs/moto_deletada.png)

## Cadastrando, editando e excluindo marcas de roupa

Vá até a aba de marcas e clique no botão "Nova marca" para realizar o cadastro.

![tela marcas](imgs/marcas.png)

Após clicar no botão, preencha os campos com os dados e clique em salvar.

![cadastrar marca de roupa](imgs/salvar_marca.png)

Se estiver tudo ok, você verá essa mensagem de sucesso:

![marca salva com sucesso](imgs/marca_salva.png)

Para editar, clique no botão de editar e altere os dados desejados:

![editar marca de roupa](imgs/editar_marca.png)

Corrigindo o erro de ortografia em "esportivo":

![editar marca de roupa](imgs/alterar_marca.png)

![marca editada com sucesso](imgs/marca_editada.png)

Para excluir, escolha o marca desejada e clique no botao excluir.

![excluir marca](imgs/excluir_marca.png)

Confirme a exlusão:

![confirmar excluir marca](imgs/confirmar_exclusao_marca.png)

![marca deletada com sucesso](imgs/marca_deletada.png)

## Cadastrando, editando e excluindo usuários

Vá até a aba de usuários e clique no botão "Novo usuário" para realizar o cadastro.

![tela usuarios](imgs/usuarios.png)

Após clicar no botão, preencha os campos com os dados e clique em salvar.

![cadastrar usuario](imgs/salvar_usuario.png)

Se estiver tudo ok, você verá essa mensagem de sucesso:

![usuário salvo com sucesso](imgs/usuario_salvo.png)

Para editar, clique no botão de editar e altere os dados desejados:

![editar usuário](imgs/editar_usuario.png)

Alterando o email do usuário.

![editar usuário](imgs/alterar_usuario.png)

![usuário editado com sucesso](imgs/usuario_editado.png)

Para excluir, escolha o usuário desejado e clique no botao excluir.

![excluir usuário](imgs/excluir_usuario.png)

Confirme a exlusão:

![confirmar excluir usuário](imgs/confirmar_exclusao_usuario.png)

![usuário deletado com sucesso](imgs/usuario_deletado.png)