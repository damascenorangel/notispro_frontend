import React, { useState } from "react";
import * as XLSX from "xlsx";

function Apontamento() {
  const [filtroCodigo, setFiltroCodigo] = useState("");
  const [codigoFiltrado, setCodigoFiltrado] = useState("");
  const [apontamentos, setApontamentos] = useState([]);
  const [planilhasFechadas, setPlanilhasFechadas] = useState([]);

  const atualizarStatus = (id, novoStatus) => {
    setApontamentos((prev) =>
      prev.map((a) => {
        if (a.id === id) {
          if (novoStatus !== "Pendente" && (!a.entregador || a.entregador.trim() === "")) {
            alert("Preencha o campo Entregador antes de alterar o Status para diferente de Pendente.");
            return a;
          }
          const dataAtual = new Date().toLocaleDateString("pt-BR");
          return {
            ...a,
            status: novoStatus,
            coleta: a.coleta || dataAtual,
            devNotis: novoStatus !== "Pendente" ? dataAtual : "",
          };
        }
        return a;
      })
    );
  };

  const handleEntregadorChange = (id, nome) => {
    setApontamentos((prev) => prev.map((a) => (a.id === id ? { ...a, entregador: nome } : a)));
  };

  const aplicarFiltroCodigo = () => {
    setCodigoFiltrado(filtroCodigo.trim());
  };

  const limparFiltroCodigo = () => {
    setFiltroCodigo("");
    setCodigoFiltrado("");
  };

  const apontamentosFiltrados = apontamentos.filter((a) => {
    if (!codigoFiltrado) return true;
    return a.codigo.toString().toLowerCase().includes(codigoFiltrado.toLowerCase());
  });

  const handleFileUpload = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (evt) => {
      const data = evt.target.result;
      const workbook = XLSX.read(data, { type: "binary" });
      const sheetName = workbook.SheetNames[0];
      const sheet = workbook.Sheets[sheetName];
      const jsonData = XLSX.utils.sheet_to_json(sheet);

      const codigosExistentes = new Set(apontamentos.map((a) => a.codigo));
      const codigosNovos = jsonData.map((item) => item.Apontamento);
      const duplicados = codigosNovos.some((c) => codigosExistentes.has(c));

      if (duplicados) {
        alert("Erro: Alguns códigos da planilha já existem no grid. Nenhum registro será adicionado.");
        return;
      }

      const novosApontamentos = jsonData.map((item, index) => ({
        id: apontamentos.length + index + 1,
        entregador: "",
        bairro: item.Devedor || "",
        tipo: item.Apresentante || "",
        codigo: item.Apontamento || "",
        status: "Pendente",
        obs: "-",
        coleta: new Date().toLocaleDateString("pt-BR"),
        dataEF: "",
        devNotis: "",
        dev2Tab: file.name,
      }));

      setApontamentos((prev) => [...prev, ...novosApontamentos]);
    };

    reader.readAsBinaryString(file);
  };

  return (
    <div>
      <h2>Tela de Apontamento</h2>

      <div style={{ marginBottom: "10px" }}>
        <label>Upload Planilha: </label>
        <input type="file" accept=".xlsx,.xls,.csv" onChange={handleFileUpload} />
      </div>

      <div style={{ marginBottom: "10px" }}>
        <label>Filtrar por Código: </label>
        <input
          type="text"
          value={filtroCodigo}
          onChange={(e) => setFiltroCodigo(e.target.value)}
          placeholder="Digite o código"
        />
        <button onClick={aplicarFiltroCodigo}>Filtrar</button>
        <button onClick={limparFiltroCodigo}>Limpar</button>
      </div>

      <table className="apontamento-table apontamento-grid" style={{ fontSize: "12px" }}>
        <thead>
          <tr>
            <th>Entregador</th>
            <th>Bairro</th>
            <th>Tipo</th>
            <th>Código</th>
            <th>Status</th>
            <th>OBS</th>
            <th>Coleta</th>
            <th>Praz Importadores</th>
            <th>Dev Notis</th>
            <th>Planilha</th>
          </tr>
        </thead>
        <tbody>
          {apontamentosFiltrados.map((a) => (
            <tr key={a.id}>
              <td>
                <select
                  value={a.entregador}
                  onChange={(e) => handleEntregadorChange(a.id, e.target.value)}
                  disabled={planilhasFechadas.includes(a.dev2Tab)}
                >
                  <option value="">Selecione</option>
                  <option value="João Silva">João Silva</option>
                  <option value="Maria Oliveira">Maria Oliveira</option>
                  <option value="Carlos Santos">Carlos Santos</option>
                </select>
              </td>
              <td>{a.bairro}</td>
              <td>{a.tipo}</td>
              <td
                style={{
                  backgroundColor: planilhasFechadas.includes(a.dev2Tab) ? "#e9ecef" : "#fff",
                  border: "1px solid #ddd",
                  padding: "8px",
                  textAlign: "center",
                  userSelect: "none",
                }}
              >
                {a.codigo}
              </td>
              <td>
                <select
                  value={a.status}
                  onChange={(e) => atualizarStatus(a.id, e.target.value)}
                  disabled={planilhasFechadas.includes(a.dev2Tab)}
                >
                  <option value="Pendente">Pendente</option>
                  <option value="Entregue">Entregue</option>
                  <option value="Devolvido">Devolvido</option>
                  <option value="Em trânsito">Em trânsito</option>
                </select>
              </td>
              <td>{a.obs}</td>
              <td>{a.coleta}</td>
              <td>{a.prazimportadores}</td>
              <td>{a.devNotis}</td>
              <td>{a.dev2Tab}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default Apontamento;
