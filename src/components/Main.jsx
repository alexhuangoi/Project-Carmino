import { Link } from "react-router-dom";
import "./main.css";

function Main() {
  const sec3Categories = [
    "negocios", "techno", "produtividade", "filme", "lifestyle",
    "educação", "mailing", "eCommerce", "alimentação", "social"
  ];

  const editorChoices = [
    "O uso negativo da internet",
    "O segredo do brainstorm",
    "Escalar para pequenos negócios",
    "O futuro do trabalho remoto"
  ];

  return (
    <main>

      {/* SECTION 1: Título + Botões + Imagem */}
      <section className="section-1">
        <div className="left">
          <h1>Navegue por tópico de interesse</h1>
          <p>Descubra conteúdos por categorias, posts em destaque e as escolhas do editor.</p>
          <div className="btn-area">
            <button className="btn-primary">Explorar Categoria</button>
            <button className="btn-secondary">Assine a Newsletter</button>
          </div>
        </div>
        <div className="right">
          <span>Imagem</span>
        </div>
      </section>

      {/* SECTION 2: Categorias populares */}
      <section className="section-2">
        <h2 className="sec2-title">categorias populares</h2>
        <div className="sec2-box-area">
          <a href="/work" className="sec2-box"><span>work</span></a>
          <a href="/book" className="sec2-box"><span>book</span></a>
          <a href="/techno" className="sec2-box"><span>techno</span></a>
        </div>
      </section>

      {/* SECTION 3: Todas as categorias */}
      <section className="section-3">
        <h2 className="sec3-title">todas as categorias</h2>
        <div className="sec3-grid">
          {sec3Categories.map((cat) => (
            <Link key={cat} to={`/categoria/${cat}`} className="sec3-box">
              {cat}
            </Link>
          ))}
        </div>
      </section>

      {/* SECTION 4: Postagens + Escolhas do Editor */}
      <section className="section-4">
        <div className="section-4-left">
          <h2 className="sec4-title">postagens em destaque</h2>
          <div className="sec4-posts">
            <a href="/post1" className="sec4-post">
              <div className="sec4-post-img placeholder"><span>Imagem</span></div>
              <div className="sec4-post-content">
                <div className="sec4-post-meta">31 jul 2025 • destaque</div>
                <h3 className="sec4-post-title">erros de design que todos devem evitar</h3>
                <div className="sec4-post-footer"><span>3 min de leitura</span></div>
              </div>
            </a>
            <a href="/post2" className="sec4-post">
              <div className="sec4-post-img placeholder"><span>Imagem</span></div>
              <div className="sec4-post-content">
                <div className="sec4-post-meta">31 jul 2025 • destaque</div>
                <h3 className="sec4-post-title">As maiores empresas por Receita</h3>
              </div>
            </a>
          </div>
        </div>

        <div className="section-4-right">
          <h3 className="sec4-right-title">Escolhas do Editor</h3>
          <ul className="sec4-right-list">
            {editorChoices.map((choice, i) => <li key={i}>{choice}</li>)}
          </ul>
        </div>
      </section>

      {/* SECTION 5 */}
      <section className="section-5">
        {/* Conteúdo futuro */}
      </section>

      {/* SECTION 6 */}
      <section className="section-6">
        {/* Conteúdo futuro */}
      </section>

    </main>
  );
}

export default Main;
