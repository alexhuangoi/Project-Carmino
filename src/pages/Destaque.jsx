import React from "react";
import "./Destaque.css";

function Destaque() {
  return (
    <div className="destaque-page">
      <h1>Destaque</h1>

      <div className="posts-grid">
        {/* 9 个卡片 */}
        <div className="post-card">
          <div className="placeholder-img">imagem</div>
          <div className="post-title">Destaque 1</div>
        </div>

        <div className="post-card">
          <div className="placeholder-img">imagem</div>
          <div className="post-title">Destaque 2</div>
        </div>

        <div className="post-card">
          <div className="placeholder-img">imagem</div>
          <div className="post-title">Destaque 3</div>
        </div>

        <div className="post-card">
          <div className="placeholder-img">imagem</div>
          <div className="post-title">Destaque 4</div>
        </div>

        <div className="post-card">
          <div className="placeholder-img">imagem</div>
          <div className="post-title">Destaque 5</div>
        </div>

        <div className="post-card">
          <div className="placeholder-img">imagem</div>
          <div className="post-title">Destaque 6</div>
        </div>

        <div className="post-card">
          <div className="placeholder-img">imagem</div>
          <div className="post-title">Destaque 7</div>
        </div>

        <div className="post-card">
          <div className="placeholder-img">imagem</div>
          <div className="post-title">Destaque 8</div>
        </div>

        <div className="post-card">
          <div className="placeholder-img">imagem</div>
          <div className="post-title">Destaque 9</div>
        </div>
      </div>
    </div>
  );
}

export default Destaque;
