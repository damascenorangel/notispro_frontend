import React from "react";

function Configuracoes({ configUsuarios }) {
  return (
    <div>
      <h2>Configurações de Usuários</h2>
      <table className="usuarios-table" style={{ fontSize: "12px" }}>
        <thead>
          <tr>
            <th>Nome</th>
            <th>Usuário</th>
            <th>Senha</th>
            <th>Status</th>
            <th>Permissão</th>
          </tr>
        </thead>
        <tbody>
          {configUsuarios.map((u) => (
            <tr key={u.id}>
              <td>{u.nome}</td>
              <td>{u.usuario}</td>
              <td>{u.senha}</td>
              <td>{u.status}</td>
              <td>{u.permissao}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default Configuracoes;
