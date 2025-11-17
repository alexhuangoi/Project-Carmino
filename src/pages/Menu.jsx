import React, { useState } from "react";
import "./Menu.css";

function Menu() {
  const [selected, setSelected] = useState("Categorias");

  const menuItems = [
    { key: "Categorias", label: "Categorias" },
    { key: "Criar", label: "Criar Post" },
    { key: "Escolhas", label: "Escolhas do Editor" },
    { key: "Usuarios", label: "Usuários" },
    { key: "Revisao", label: "Fila de Revisão" },
    { key: "Comentarios", label: "Fila de Comentários" },
  ];

  const renderContent = () => {
    switch (selected) {
      case "Categorias":
        return <p>Conteúdo do Dashboard</p>;
      case "Criar":
        return (
          <div className="create-post">
            <h2>Criar Post</h2>
            <input type="text" className="post-title" placeholder="Título" />
            <textarea className="post-content" placeholder="Escreve aqui..."></textarea>
            <div className="post-meta">
              <input type="text" className="meta-box" placeholder="Categorias e Tags" />
              <div className="meta-box upload-box">Upload da imagem de capa</div>
            </div>
            <div className="post-buttons">
              <button className="btn-outline-green">Salvar rascunho</button>
              <button className="btn-outline-green">Enviar para revisão</button>
              <button className="btn-green">Publicar (Admin)</button>
            </div>
          </div>
        );
      case "Escolhas":
        return (
          <div className="escolhas-editor">
            <h2>Escolhas do Editor</h2>
            <input type="text" className="search-escolhas" placeholder="Pesquisar posts..." />
            <div className="escolhas-list">
              {[1, 2, 3, 4, 5].map((num) => (
                <div className="escolhas-row" key={num}>
                  <div className="post-name">Post{num}</div>
                  <button className="btn-agendar">Agendar</button>
                </div>
              ))}
            </div>
          </div>
        );
      case "Usuarios":
        return (
          <div className="usuarios-page">
            <h2>Usuários</h2>
            <input type="text" className="search-usuarios" placeholder="Pesquisar usuários..." />
            <div className="usuarios-header">
              <div className="col">Usuário</div>
              <div className="col">E-mail</div>
              <div className="col">Status</div>
              <div className="col">Ações</div>
            </div>
            <div className="usuarios-list">
              {[1, 2, 3, 4, 5].map((num) => (
                <div className="usuarios-row" key={num}>
                  <div className="col">Usuario{num}</div>
                  <div className="col">email@teste.com</div>
                  <div className="col">Ativo</div>
                  <div className="col">
                    <button className="btn-bloquear">Bloquear</button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        );
      case "Revisao":
        return (
          <div className="fila-revisao-page">
            <h2>Fila de Revisão</h2>
            <input type="text" className="search-fila" placeholder="Pesquisar posts..." />
            <div className="fila-header">
              <div className="col">Título</div>
              <div className="col">Autor</div>
              <div className="col">Status</div>
              <div className="col">Ações</div>
            </div>
            <div className="fila-list">
              {[1, 2, 3, 4, 5].map((num) => (
                <div className="fila-row" key={num}>
                  <div className="col">Post{num}</div>
                  <div className="col">Autor{num}</div>
                  <div className="col">Em Revisão</div>
                  <div className="col actions">
                    <button className="btn-action">Aprovar</button>
                    <button className="btn-action">Reprovar</button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        );
      case "Comentarios":
        return (
          <div className="fila-revisao-page">
            <h2>Fila de Comentários</h2>
            <input type="text" className="search-fila" placeholder="Pesquisar posts..." />
            <div className="fila-header">
              <div className="col">Título</div>
              <div className="col">Autor</div>
              <div className="col">Status</div>
              <div className="col">Ações</div>
            </div>
            <div className="fila-list">
              {[1, 2, 3, 4, 5].map((num) => (
                <div className="fila-row" key={num}>
                  <div className="col">Comentário{num}</div>
                  <div className="col">Autor{num}</div>
                  <div className="col">Em Revisão</div>
                  <div className="col actions">
                    <button className="btn-action">Aprovar</button>
                    <button className="btn-action">Reprovar</button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        );
      default:
        return <p>Selecione uma opção no menu</p>;
    }
  };

  return (
    <div className="menu-page">
      <div className="menu-left">
        <div className="menu-card">
          <h2>Menu</h2>
          <ul>
            {menuItems.map((item) => (
              <li
                key={item.key}
                className={selected === item.key ? "selected" : ""}
                onClick={() => setSelected(item.key)}
              >
                • {item.label}
              </li>
            ))}
          </ul>
        </div>
      </div>
      <div className="menu-right">
        <div className="top-cards">
          <div className="top-card">
            <div className="top-title">Post</div>
            <div className="top-number">28</div>
          </div>
          <div className="top-card">
            <div className="top-title">Visualizações</div>
            <div className="top-number">54k</div>
          </div>
          <div className="top-card">
            <div className="top-title">Inscritos</div>
            <div className="top-number">12k</div>
          </div>
          <div className="top-card">
            <div className="top-title">Pendências</div>
            <div className="top-number">7</div>
          </div>
        </div>
        <div className="bottom-content">{renderContent()}</div>
      </div>
    </div>
  );
}

export default Menu;
