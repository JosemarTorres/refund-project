// Seleciona os itens do formulário.
const form = document.querySelector("form");
const amount = document.getElementById("amount");
const expense = document.getElementById("expense");
const category = document.getElementById("category");

// Seleciona os elementos da lista
const expenseList = document.querySelector("ul")
const expensesTotal = document.querySelector("aside header h2")
const expensesQuantity = document.querySelector("aside header p span")

// Capturando o evento de input.
amount.oninput = () => {
  // Obtém o valor atual do input e remove caracteres não númericos.
  let value = amount.value.replace(/\D/g, "");

  // Transforma o valor em centavos
  value = Number(value) / 100;

  // Atualiza o valor do input
  amount.value = formatCurrencyBRL(value);
};

function formatCurrencyBRL(value) {
  // Formata o valor no padrão BRL.
  value = value.toLocaleString("pt-BR", {
    style: "currency",
    currency: "BRL"
  })

  return value
}

// Captura o evento de submit do formulário para obter os valores.
form.onsubmit = (event) => {
  // Previne o comportamento padrão de reload.
  event.preventDefault()

  // Cria um objeto com os detalhes da nova despesa.
  const newExpense = {
    id: new Date().getTime(),
    expense: expense.value,
    category_id: category.value,
    category_name: category.options[category.selectedIndex].text,
    amount: amount.value,
    created_at: new Date(),
  }

  // Chama a função que irá adicionar o item na lista.
  expenseAdd(newExpense)
}

// Adiciona um novo item na lista.
function expenseAdd(newExpense) {
  try {
    // Cria o elemento para add o item(li) na lista(ul)
    const expenseItem = document.createElement("li")
    expenseItem.classList.add("expense") 

    // Cria o ícone da categoria
    const expenseIcon = document.createElement("img")
    expenseIcon.setAttribute("src", `img/${newExpense.category_id}.svg`)
    expenseIcon.setAttribute("alt", newExpense.category_name)

    // Cria a info da despesa
    const expenseInfo = document.createElement("div")
    expenseInfo.classList.add("expense-info")

    // Cria o nome da despesa
    const expenseName = document.createElement("strong")
    expenseName.textContent = newExpense.expense

    // Cria a categoria da despesa
    const expenseCategory = document.createElement("span")
    expenseCategory.textContent = newExpense.category_name

    // Adiciona o nome e a categoria na div das informações da despesa
    expenseInfo.append(expenseName, expenseCategory)

    // Criar o valor da despesa.
    const expenseAmount = document.createElement("span")
    expenseAmount.classList.add("expense-amount")
    expenseAmount.innerHTML = `<small>R$</small>${newExpense.amount.toUpperCase().replace("R$", "")}` 

    // Cria um ícone de remover
    const removeIcon = document.createElement("img")
    removeIcon.classList.add("remove-icon")
    removeIcon.setAttribute("src", "img/remove.svg")
    removeIcon.setAttribute("alt", "remover")

    // Adiciona as informações no item.
    expenseItem.append(expenseIcon, expenseInfo, expenseAmount, removeIcon)

    // Adiciona o item na lista.
    expenseList.append(expenseItem)

    // Limpa o formulário para adicionar um novo item.
    formClear()

    // Atualiza os totais.
    updateTotals()
  } catch (error){
    alert("Não foi possível atualizar a lista de despesas.")
    console.log(error)
  }
}

// Atualizar os totais 
function updateTotals() {
  try {
    // Recupera todos os itens(li) da lista(ul)
    const itens = expenseList.children

    // Atualiza a quantidade de itens na lista
    expensesQuantity.textContent = `${itens.length} ${itens.length > 1 ? "despesas" : "despesa"}`

    // Variável para incrementar o total 
    let total = 0

    // Percorre cada item(li) da lista(ul)
    for (let item = 0; item < itens.length; item++){
      const itemAmount = itens[item].querySelector(".expense-amount") 

      // remove caracteres não numéricos e substitui vírgula por ponto.
      let value = itemAmount.textContent.replace(/[^\d,]/g, "").replace(",", ".")

      // Converte o valor para float
      value = parseFloat(value)

      // Verifica se o número é válido
      if(isNaN(value)) {
        return alert("Não foi possível calcular o total. O valor não parece ser um número.")
      }

      // Incrementar o valor total 
      total += Number(value) 
    }

    // Cria a span para adicionar o R$ formatado 
    const symbolBRL = document.createElement("small")
    symbolBRL.textContent = "R$" + total

    // Formata o valor e remove o "R$" que será exibido pela small.
    total = formatCurrencyBRL(total).toUpperCase().replace("R$", "")

    // Limpa o conteúdo do elemento.
    expensesTotal.innerHTML = ""

    // Adiciona o símbolo da moeda e o valor total formatado.
    expensesTotal.append(symbolBRL, total)

  } catch (error) {
    console.log(error)
    alert("Não foi possível atualizar os totais")
  }
}

// Evento que captura o clique nos itens(li) da lista(ul)
expenseList.addEventListener("click", (event) => {
  if(event.target.classList.contains("remove-icon")){
    // Obtém a li pai do elemento clicado
    const item = event.target.closest(".expense")

    // Remove o item da lista
    item.remove()
  }
  // Atualiza os totais. 
  updateTotals()
})

// Limpa dos campos 
function formClear(){
  // Limpa os inputs.
  amount.value = ""
  category.value = ""
  expense.value = ""

  // Coloca o foco no input de amount.
  expense.focus()
}