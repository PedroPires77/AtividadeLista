import React, { useState } from "react";

export default function Orcamento() {
  const [descricao, setDescricao] = useState("");
  const [qtd, setQtd] = useState(1);
  const [valor, setValor] = useState(0);
  const [itens, setItens] = useState([]);

  const add = () => {
    if (!descricao || qtd <= 0 || valor <= 0) return;
    setItens([...itens, { id: Date.now(), descricao, qtd, valor, total: qtd * valor }]);
    setDescricao(""); setQtd(1); setValor(0);
  };

  return (
    <div style={{ padding: 20 }}>
      <h2>Orçamento</h2>
      <input placeholder="Descrição" value={descricao} onChange={e => setDescricao(e.target.value)} />
      <input type="number" min="1" value={qtd} onChange={e => setQtd(Number(e.target.value))} style={{ width: 50 }} />
      <input type="number" min="0" value={valor} onChange={e => setValor(Number(e.target.value))} style={{ width: 70 }} />
      <button onClick={add}>Adicionar</button>

      <table border="1" style={{ marginTop: 10 }}>
        <thead><tr><th>Descrição</th><th>Qtd</th><th>Unitário</th><th>Total</th></tr></thead>
        <tbody>
          {itens.map(i => <tr key={i.id}><td>{i.descricao}</td><td>{i.qtd}</td><td>{i.valor.toFixed(2)}</td><td>{i.total.toFixed(2)}</td></tr>)}
        </tbody>
      </table>

      <h3>Total Geral: {itens.reduce((a,i)=>a+i.total,0).toFixed(2)}</h3>
    </div>
  );
}
