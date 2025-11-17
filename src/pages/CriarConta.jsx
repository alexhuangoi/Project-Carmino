import React from "react";
import "./CriarConta.css";

function CriarConta() {
  return (
    <main className="criar-page">
      <div className="criar-box">
        <h2>Criar Conta</h2>

        {/* 输入框 */}
        <input type="text" placeholder="Nome completo" className="criar-input" />
        <input type="email" placeholder="E-mail" className="criar-input" />
        <input type="password" placeholder="Senha" className="criar-input" />
        <input type="password" placeholder="Confirma senha" className="criar-input" />

        {/* 勾选框 */}
        <div className="checkbox-container">
          <input type="checkbox" id="terms" />
          <label htmlFor="terms">
            Concordo com os termos e a política de privacidade
          </label>
        </div>

        {/* 按钮 */}
        <button className="btn-cadastrar">Cadastrar</button>
      </div>
    </main>
  );
}

export default CriarConta;
