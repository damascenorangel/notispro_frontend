import React from "react";

function Dashboard({ user }) {
  return (
    <div>
      <h2>Dashboard</h2>
      <p>Bem-vindo, {user}!</p>
    </div>
  );
}

export default Dashboard;
