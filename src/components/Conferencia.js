import React, { useEffect } from "react";

function Conferencia({
  planilhasBanco,
  setPlanilhasBanco,
  selectedFileConferencia,
  setSelectedFileConferencia,
}) {
  const inativarPlanilha = (nomePlanilha) => {
    if (
      window.confirm(
        `Deseja inativar a planilha "${nomePlanilha}"? Esta ação removerá do apontamento.`
      )
    ) {
      setPlanilhasBanco((prev) =>
        prev.filter((p) => p.planilha !== nomePlanilha)
      );
      alert(`Planilha "${nomePlanilha}" inativada.`);
    }
  };

  const handleUploadConferencia = async () => {
    const file = selectedFileConferencia;
    if (!file) {
      alert("Selecione um arquivo primeiro.");
      return;
    }

    const formData = new FormData();
    formData.append("file", file);

    try {
      const response = await fetch("http://127.0.0.1:8000/planilha/upload", {
        method: "POST",
        body: formData,
      });

      if (!response.ok) {
        let detail = "";
        try {
          const data = await response.json();
          detail = data.detail || data.message || JSON.stringify(data);
        } catch {
          detail = response.statusText;
        }
        alert("Erro ao enviar planilha: " + detail);
        return;
      }

      const result = await response.json();
      alert(result.mensagem || "Planilha enviada e gravada com sucesso!");
      setSelectedFileConferencia(null);

      // Atualiza lista de planilhas após upload
      fetch("http://127.0.0.1:8000/planilha/listar")
        .then((res) => res.json())
        .then((data) => {
          if (Array.isArray(data)) {
            setPlanilhasBanco(data);
          } else if (data && data.planilhas) {
            setPlanilhasBanco(data.planilhas);
          } else {
            setPlanilhasBanco([]);
          }
        })
        .catch(console.error);
    } catch (err) {
      console.error("Erro no upload:", err);
      alert("Erro de conexão ao enviar a planilha: " + err.message);
    }
  };

  // Busca as planilhas do banco sempre que entrar na tela Conferência
  useEffect(() => {
    fetch("http://127.0.0.1:8000/planilha/listar")
      .then((res) => res.json())
      .then((data) => {
        if (Array.isArray(data)) {
          setPlanilhasBanco(data);
        } else if (data && data.planilhas) {
          setPlanilhasBanco(data.planilhas);
        } else {
          setPlanilhasBanco([]);
        }
      })
      .catch((err) => {
        console.error("Erro ao carregar planilhas:", err);
        setPlanilhasBanco([]);
      });
  }, []);

  return (
    <div>
      <h2>Tela de Conferência</h2>

      <div className="upload-section">
        <h3>Upload de Planilha</h3>
        <input
          type="file"
          accept=".xlsx,.xls,.csv"
          onChange={(e) => setSelectedFileConferencia(e.target.files[0])}
        />
        <button
          onClick={handleUploadConferencia}
          style={{
            marginLeft: "8px",
            padding: "6px 10px",
            borderRadius: "6px",
            cursor: "pointer",
          }}
        >
          Enviar ao banco
        </button>
      </div>

      <table
        className="apontamento-table"
        style={{ marginTop: "15px", width: "100%", fontSize: "14px" }}
      >
        <thead>
          <tr>
            <th style={{ textAlign: "left" }}>Planilha</th>
            <th style={{ width: "120px", textAlign: "center" }}>
              Qtd Apontamentos
            </th>
            <th style={{ width: "100px", textAlign: "center" }}>Ação</th>
          </tr>
        </thead>
        <tbody>
          {planilhasBanco.length === 0 ? (
            <tr>
              <td colSpan="3" style={{ textAlign: "center" }}>
                Nenhuma planilha encontrada.
              </td>
            </tr>
          ) : (
            planilhasBanco.map((p, index) => (
              <tr key={index}>
                <td>{p.planilha}</td>
                <td style={{ textAlign: "center" }}>
                  {p.quantidade ? p.quantidade.toString().padStart(2, "0") : "01"}
                </td>
                <td style={{ textAlign: "center" }}>
                  <button
                    onClick={() => inativarPlanilha(p.planilha)}
                    style={{
                      padding: "5px 10px",
                      borderRadius: "6px",
                      cursor: "pointer",
                      backgroundColor: "#ff4d4d",
                      color: "white",
                      border: "none",
                    }}
                  >
                    Inativar
                  </button>
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
}

export default Conferencia;
