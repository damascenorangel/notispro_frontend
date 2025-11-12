import React, { useState, useEffect } from "react";
import "./App.css";

import Login from "./components/Login";
import Sidebar from "./components/Sidebar";
import Dashboard from "./components/Dashboard";
import Apontamento from "./components/Apontamento";
import Conferencia from "./components/Conferencia";
import Entregador from "./components/Entregador";
import Configuracoes from "./components/Configuracoes";

function App() {
  const [user, setUser] = useState("");
  const [password, setPassword] = useState("");
  const [isLogged, setIsLogged] = useState(false);
  const [activeScreen, setActiveScreen] = useState("Dashboard");

  // Estados específicos da aplicação, que antes estavam no App.js:
  const [filtroCodigo, setFiltroCodigo] = useState("");
  const [codigoFiltrado, setCodigoFiltrado] = useState("");
  const [apontamentos, setApontamentos] = useState([]);
  const [planilhasFechadas, setPlanilhasFechadas] = useState([]);
  const [conferencias, setConferencias] = useState([
    { id: 1, doc: "Documento A", status: "Pendente" },
    { id: 2, doc: "Documento B", status: "Pendente" },
  ]);
  const [configUsuarios, setConfigUsuarios] = useState([
    {
      id: 1,
      nome: "Rangel Damasceno",
      usuario: "rangel",
      senha: "1234",
      status: "Ativo",
      permissao: "TOTAL",
    },
    {
      id: 2,
      nome: "Luiz Antônio",
      usuario: "neto",
      senha: "neto123",
      status: "Ativo",
      permissao: "LIMITADA",
    },
  ]);
  const [planilhasInativas, setPlanilhasInativas] = useState([]);
  const [backupApontamentos, setBackupApontamentos] = useState([]);
  const [planilhasBanco, setPlanilhasBanco] = useState([]);
  const [selectedFileConferencia, setSelectedFileConferencia] = useState(null);

  // Funções relacionadas ao login
  const handleLogin = async (e) => {
    e.preventDefault();

    const formData = new FormData();
    formData.append("username", user);
    formData.append("password", password);

    try {
      const response = await fetch("http://127.0.0.1:8000/login", {
        method: "POST",
        body: formData,
      });

      if (!response.ok) {
        alert("Usuário ou senha inválidos!");
        return;
      }

      const data = await response.json();
      alert("Login bem-sucedido para: " + data.usuario);
      setIsLogged(true);
    } catch (error) {
      alert("Erro de conexão com o servidor.");
      console.error(error);
    }
  };

  const handleLogout = () => {
    if (window.confirm("Deseja realmente sair do sistema?")) {
      setIsLogged(false);
      setUser("");
      setPassword("");
      setActiveScreen("Dashboard");
      alert("Logout realizado com sucesso!");
    }
  };

  if (!isLogged) {
    return (
      <Login
        user={user}
        setUser={setUser}
        password={password}
        setPassword={setPassword}
        handleLogin={handleLogin}
      />
    );
  }

  return (
    <div className="app-container">
      <Sidebar
        user={user}
        setActiveScreen={setActiveScreen}
        handleLogout={handleLogout}
      />

      <div className="main-frame">
        {activeScreen === "Dashboard" && <Dashboard user={user} />}
        {activeScreen === "Apontamento" && (
          <Apontamento
            filtroCodigo={filtroCodigo}
            setFiltroCodigo={setFiltroCodigo}
            codigoFiltrado={codigoFiltrado}
            setCodigoFiltrado={setCodigoFiltrado}
            apontamentos={apontamentos}
            setApontamentos={setApontamentos}
            planilhasFechadas={planilhasFechadas}
            setPlanilhasFechadas={setPlanilhasFechadas}
            planilhasInativas={planilhasInativas}
            setPlanilhasInativas={setPlanilhasInativas}
            backupApontamentos={backupApontamentos}
            setBackupApontamentos={setBackupApontamentos}
          />
        )}
        {activeScreen === "Conferência" && (
          <Conferencia
            planilhasBanco={planilhasBanco}
            setPlanilhasBanco={setPlanilhasBanco}
            selectedFileConferencia={selectedFileConferencia}
            setSelectedFileConferencia={setSelectedFileConferencia}
          />
        )}
        {activeScreen === "Entregador" && <Entregador />}
        {activeScreen === "Configurações" && (
          <Configuracoes configUsuarios={configUsuarios} />
        )}
      </div>
    </div>
  );
}

export default App;
