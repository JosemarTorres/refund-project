// Seleciona os itens do formulário.
const form = document.querySelector("form");
const amount = document.getElementById("amount");n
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