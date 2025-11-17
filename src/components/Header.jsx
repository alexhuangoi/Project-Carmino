import { Link } from "react-router-dom";
import "./Header.css";

function Header() {
  return (
    <header className="header">
      <div className="left-area">
        <div className="logo">Habit</div>

        <nav className="nav">
          <ul>
            <li>
              <Link to="/">Início</Link>
            </li>
            <li>
              <Link to="/paginas">Páginas</Link>
            </li>
            <li>
              <Link to="/destaque">Destaque</Link> {/* 点击跳转 */}
            </li>
            <li>
              <Link to="/assinar">Assinar</Link>
            </li>
            <li>
              <Link to="/admin">Admin</Link>
            </li>
          </ul>
        </nav>
      </div>

      <div className="right-area">
        <input type="text" placeholder="Busca" className="search-input" />
        <button className="btn">Busca</button>
        <Link to="/login">
            <button className="btn">Entra</button>
        </Link>
      </div>
    </header>
  );
}

export default Header;
