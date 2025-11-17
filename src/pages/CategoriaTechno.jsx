import React from "react";
import "./categoria.css";

function CategoriaTechno() {
  const posts = Array.from({ length: 9 }, (_, i) => ({
    id: i + 1,
    title: `Titulo da postagem ${i + 1}`,
    date: "31 jul 2025"
  }));

  return (
    <main className="categoria-techno">
      <h1>Categoria: Techno</h1>

      <div className="posts-grid">
        {posts.map((post) => (
          <div key={post.id} className="post-card">
            <div className="post-img">
              <div className="placeholder-img">imagem</div>
            </div>
            <div className="post-title">{post.title}</div>
            <div className="post-date">{post.date}</div>
          </div>
        ))}
      </div>
    </main>
  );
}

export default CategoriaTechno;
