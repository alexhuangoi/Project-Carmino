import React from "react";
import "./Assinar.css";

function Assinar() {
  return (
    <div className="assinar-page">
      <div className="assinar-card">
        <h2>Assine a newsletter</h2>

        <input
          type="email"
          placeholder="Digite seu email"
          className="email-input"
        />

        <label className="checkbox-label">
          <input type="checkbox" />
          concordo em receber comunicações e li a política de privacidade
        </label>

        <button className="assinar-btn">Assinar</button>
      </div>
    </div>
  );
}

export default Assinar;
