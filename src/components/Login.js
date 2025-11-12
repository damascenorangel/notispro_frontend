import React from "react";

function Login({ user, setUser, password, setPassword, handleLogin }) {
  return (
    <div className="login-container">
      <div className="login-left-frame">
        <form onSubmit={handleLogin}>
          <h2>Login</h2>
          <input
            type="text"
            placeholder="Usuário"
            value={user}
            onChange={(e) => setUser(e.target.value)}
            required
          />
          <input
            type="password"
            placeholder="Senha"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
          <button type="submit">Entrar</button>
        </form>
      </div>
      <div className="login-right-frame">
        <img
          src="/apontamento_login.jpg"
          alt="Imagem de Apontamento de Intimações"
          className="login-image"
        />
      </div>
    </div>
  );
}

export default Login;
