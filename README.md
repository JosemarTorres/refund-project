# Refund — Solicitação de Reembolso (RocketSeat)

![Logo do projeto](./img/logo.svg)

Aplicação web para cadastrar despesas e acompanhar o valor total das solicitações de reembolso.

## Preview da aplicação

### Tela inicial

![Tela inicial da aplicação](./screenshots/preview.png)

### Cadastro de uma despesa

![Cadastro de despesa](./screenshots/expense-registration.png)

### Lista e cálculo do total

![Lista de despesas e valor total](./screenshots/list-expenses.png)

## Sobre o projeto

O **Refund** permite registrar despesas informando:

- Nome da despesa
- Categoria
- Valor

As despesas são exibidas em uma lista, com cálculo automático do valor total. O usuário também pode remover itens cadastrados.

## Funcionalidades

- Cadastro de novas despesas
- Seleção entre cinco categorias
- Formatação automática do valor em reais
- Cálculo automático do total
- Contagem das despesas adicionadas
- Remoção de despesas
- Interface responsiva para celular, tablet e computador

## Como funciona

1. Informe o nome da despesa.
2. Selecione uma categoria.
3. Digite o valor.
4. Clique em **Adicionar despesa**.
5. O item será exibido na lista ao lado.
6. O total e a quantidade de despesas serão atualizados automaticamente.
7. Clique no ícone de remoção para excluir uma despesa.

## Categorias disponíveis

| Alimentação | Hospedagem | Serviços | Transporte | Outros |
|---|---|---|---|---|
| ![Alimentação](./img/food.svg) | ![Hospedagem](./img/accommodation.svg) | ![Serviços](./img/services.svg) | ![Transporte](./img/transport.svg) | ![Outros](./img/others.svg) |

## Tecnologias utilizadas

- HTML5
- CSS3
- JavaScript

Não há dependências externas ou necessidade de instalação de pacotes.

## Como executar

1. Clone este repositório:
  ```bash
  git clone https://github.com/JosemarTorres/refund-project.git
  ```
2. Abra a pasta do projeto.
3. Clique com o botão direito no arquivo `index.html` e execute no navegador.
