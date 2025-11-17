import React from "react";
import { Link } from "react-router-dom"; // ✅ 确保导入 Link
import "./Login.css";

function Login() {
  return (
    <main className="login-page">
      <div className="login-box">
        <h2>Entrar</h2>

        {/* 输入框 */}
        <input type="email" placeholder="E-mail" className="login-input" />
        <input type="password" placeholder="Senha" className="login-input" />

        {/* 按钮 */}
        <button className="btn-login">Entrar</button>
        <button className="btn-login-outline">Entrar com Google</button>

        {/* 下方小链接 */}
        <div className="login-links">
          <a href="#" className="no-style-link">Esqueci a senha</a>
          <Link to="/criar-conta" className="no-style-link">Criar conta</Link>
        </div>
      </div>
    </main>
  );
}

export default Login;
