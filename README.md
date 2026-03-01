# 💱 Conversor de Moedas

Conversor de moedas em tempo real com React, consumindo a ExchangeRate-API.

🔗 Ver demo ao vivo ← (https://conversor-moedas-black-and-yellow.vercel.app/)

## 📸 Preview

<img width="520" alt="image" src="https://github.com/user-attachments/assets/d1671f90-0398-4248-8bc7-d95fe523cd6d" />

## ✨ Funcionalidades

- Conversão em tempo real entre 10 moedas
- Botão para inverter moedas rapidamente
- Exibe a taxa de câmbio utilizada
- Exibe o horário da última cotação
- Tratamento de erros e estado de loading

## 🌍 Moedas disponíveis

USD · BRL · EUR · GBP · JPY · CAD · AUD · CHF · CNY · ARS

## 🛠️ Tecnologias

- [React](https://reactjs.org/)
- [ExchangeRate-API](https://www.exchangerate-api.com/) — API pública e gratuita

---

## 📁 Estrutura do projeto

```
src/
├── components/
│   └── CurrencyConverter.jsx  # Componente principal
├── data/
│   └── currencies.js          # Lista de moedas
├── services/
│   └── api.js                 # Comunicação com a API
├── styles/
│   └── CurrencyConverter.css  # Estilos
└── App.js
```

---

## 🚀 Como rodar localmente

```bash
# Clone o repositório
git clone https://github.com/gililo/conversor-moedas.git

# Entre na pasta
cd conversor-moedas

# Instale as dependências
npm install

# Rode o projeto
npm start
```

O app abrirá em `http://localhost:3000`.

---

## 👤 Autor

Feito por [gililo](https://github.com/gililo)
