// Lista de moedas disponíveis no conversor.
// Separada em arquivo próprio para facilitar a manutenção.
// Para adicionar uma nova moeda, basta incluir um novo objeto nessa lista.
const CURRENCIES = [
  { code: "USD", name: "Dólar Americano",  flag: "🇺🇸" },
  { code: "BRL", name: "Real Brasileiro",  flag: "🇧🇷" },
  { code: "EUR", name: "Euro",             flag: "🇪🇺" },
  { code: "GBP", name: "Libra Esterlina",  flag: "🇬🇧" },
  { code: "JPY", name: "Iene Japonês",     flag: "🇯🇵" },
  { code: "CAD", name: "Dólar Canadense",  flag: "🇨🇦" },
  { code: "AUD", name: "Dólar Australiano",flag: "🇦🇺" },
  { code: "CHF", name: "Franco Suíço",     flag: "🇨🇭" },
  { code: "CNY", name: "Yuan Chinês",      flag: "🇨🇳" },
  { code: "ARS", name: "Peso Argentino",   flag: "🇦🇷" },
];

export default CURRENCIES;