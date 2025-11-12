import React from "react";

function Sidebar({ user, setActiveScreen, handleLogout }) {
  return (
    <div className="sidebar">
      <h3>Menu</h3>
      {user && (
        <p style={{ fontSize: "12px", color: "#555", marginBottom: "10px" }}>
          Usuário logado: <strong>{user}</strong>
        </p>
      )}

      <button onClick={() => setActiveScreen("Dashboard")}>Dashboard</button>
      <button onClick={() => setActiveScreen("Apontamento")}>Apontamento</button>
      <button onClick={() => setActiveScreen("Conferência")}>Conferência</button>
      <button onClick={() => setActiveScreen("Entregador")}>Entregador</button>
      <button onClick={() => setActiveScreen("Configurações")}>Configurações</button>

      <button
        onClick={handleLogout}
        style={{
          marginTop: "20px",
          backgroundColor: "#ff4d4d",
          color: "white",
          border: "none",
          borderRadius: "8px",
          padding: "8px 12px",
          cursor: "pointer",
        }}
      >
        Sair
      </button>
    </div>
  );
}

export default Sidebar;
