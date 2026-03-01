// Arquivo responsável por toda comunicação com a API externa.
// Separar a lógica de API do componente é uma boa prática:
// se a API mudar, você edita só aqui, sem tocar no componente.

// URL base da ExchangeRate-API (gratuita, sem necessidade de chave)
const BASE_URL = "https://api.exchangerate-api.com/v4/latest";

// Busca as taxas de câmbio a partir de uma moeda de origem.
// Retorna a taxa da moeda de destino já calculada.
//
// Exemplo de uso:
//   const taxa = await fetchExchangeRate("USD", "BRL");
//   // taxa = 4.97
export async function fetchExchangeRate(from, to) {
  const response = await fetch(`${BASE_URL}/${from}`);

  // Se a resposta não for OK (ex: erro 404 ou 500), lança um erro
  if (!response.ok) {
    throw new Error("Falha ao buscar cotação. Tente novamente.");
  }

  const data = await response.json();

  // Verifica se a moeda de destino existe na resposta
  const rate = data.rates[to];
  if (!rate) {
    throw new Error("Moeda de destino não encontrada.");
  }

  return rate;
}