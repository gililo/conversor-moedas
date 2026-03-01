import { useState, useCallback } from "react";

// Importa a lista de moedas do arquivo de dados
import CURRENCIES from "../data/currencies";

// Importa a função que busca a taxa de câmbio na API
import { fetchExchangeRate } from "../services/api";

// Importa os estilos do arquivo CSS separado
import "../styles/CurrencyConverter.css";

export default function CurrencyConverter() {

  // Estado do valor digitado pelo usuário
  const [amount, setAmount] = useState("1");

  // Estado da moeda de origem (padrão: USD)
  const [from, setFrom] = useState("USD");

  // Estado da moeda de destino (padrão: BRL)
  const [to, setTo] = useState("BRL");

  // Estado do resultado da conversão
  const [result, setResult] = useState(null);

  // Estado da taxa de câmbio retornada pela API
  const [rate, setRate] = useState(null);

  // Estado de loading: true enquanto aguarda resposta da API
  const [loading, setLoading] = useState(false);

  // Estado de erro: guarda mensagem se a requisição falhar
  const [error, setError] = useState(null);

  // Estado do horário da última cotação buscada
  const [lastUpdated, setLastUpdated] = useState(null);

  // useCallback memoriza a função convert.
  // Ela só é recriada quando amount, from ou to mudam.
  const convert = useCallback(async () => {

    // Valida se o valor digitado é um número positivo
    if (!amount || isNaN(amount) || Number(amount) <= 0) {
      setError("Digite um valor válido.");
      return;
    }

    setLoading(true);
    setError(null);
    setResult(null);

    try {
      // Chama a função do arquivo services/api.js
      const fetchedRate = await fetchExchangeRate(from, to);

      // Calcula o resultado: valor × taxa
      setRate(fetchedRate);
      setResult((parseFloat(amount) * fetchedRate).toFixed(2));
      setLastUpdated(new Date().toLocaleTimeString("pt-BR"));

    } catch (e) {
      // Exibe a mensagem de erro retornada pelo serviço
      setError(e.message);
    } finally {
      // O finally sempre executa — garante que o loading seja desativado
      setLoading(false);
    }
  }, [amount, from, to]);

  // Inverte as moedas de origem e destino
  const swap = () => {
    setFrom(to);
    setTo(from);
    setResult(null);
    setRate(null);
  };

  // Busca os dados completos das moedas selecionadas
  const fromCurrency = CURRENCIES.find((c) => c.code === from);
  const toCurrency   = CURRENCIES.find((c) => c.code === to);

  return (
    <div className="app">
      <div className="card">

        {/* Cabeçalho */}
        <div className="header">
          <span className="label-tag">Câmbio em tempo real</span>
          <h1 className="title">
            Conversor de<em>  Moedas</em>
          </h1>
        </div>

        <div className="divider" />

        {/* Campo de valor e moeda de origem */}
        <span className="field-label">Valor e moeda de origem</span>
        <div className="input-row">
          <input
            className="amount-input"
            type="number"
            value={amount}
            onChange={(e) => { setAmount(e.target.value); setResult(null); }}
            placeholder="0.00"
            min="0"
          />
          <div className="select-wrap">
            <select
              className="currency-select"
              value={from}
              onChange={(e) => { setFrom(e.target.value); setResult(null); }}
            >
              {CURRENCIES.map((c) => (
                <option key={c.code} value={c.code}>
                  {c.flag} {c.code}
                </option>
              ))}
            </select>
            <span className="select-arrow">▾</span>
          </div>
        </div>

        {/* Botão de inverter moedas */}
        <div style={{ display: "flex", justifyContent: "center" }}>
          <button className="swap-btn" onClick={swap} title="Inverter moedas">
            ⇅
          </button>
        </div>

        {/* Campo de resultado e moeda de destino */}
        <span className="field-label">Moeda de destino</span>
        <div className="input-row">
          <div
            className="amount-input"
            style={{
              display: "flex",
              alignItems: "center",
              color: result ? "#d4af37" : "rgba(240,237,230,0.2)",
              fontSize: result ? "1.4rem" : "0.9rem",
            }}
          >
            {loading ? (
              <span className="loading-dots" style={{ fontSize: "0.85rem", color: "rgba(240,237,230,0.4)" }}>
                Buscando
              </span>
            ) : result ? result : "—"}
          </div>
          <div className="select-wrap">
            <select
              className="currency-select"
              value={to}
              onChange={(e) => { setTo(e.target.value); setResult(null); }}
            >
              {CURRENCIES.map((c) => (
                <option key={c.code} value={c.code}>
                  {c.flag} {c.code}
                </option>
              ))}
            </select>
            <span className="select-arrow">▾</span>
          </div>
        </div>

        {/* Botão principal */}
        <button className="convert-btn" onClick={convert} disabled={loading}>
          {loading ? "Convertendo..." : "Converter"}
        </button>

        {/* Mensagem de erro */}
        {error && <p className="error-msg">{error}</p>}

        {/* Box de resultado */}
        {result && !loading && (
          <div className="result-box">
            <p className="result-from">
              {amount} {fromCurrency?.flag} {from} equivale a
            </p>
            <p className="result-amount">{result}</p>
            <p className="result-meta">
              {toCurrency?.flag} {toCurrency?.name} · 1 {from} = {rate?.toFixed(4)} {to}
            </p>
          </div>
        )}

        {/* Horário da última cotação */}
        {lastUpdated && (
          <p className="rate-info">
            Cotação obtida às {lastUpdated} · ExchangeRate-API
          </p>
        )}

      </div>
    </div>
  );
}