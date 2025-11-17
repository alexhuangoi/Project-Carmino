import "./Footer.css";

function Footer() {
    return (
        <footer className="footer">

            {/* 上面 5 个圆角按钮 */}
            <div className="footer-buttons">
            <button className="footer-btn">Instagram</button>
            <button className="footer-btn">Work</button>
            <button className="footer-btn">Bags</button>
            <button className="footer-btn">Lamp</button>
            <button className="footer-btn">Books</button>
            </div>
        
            {/* 底部版权文字 */}
            <p className="footer-copy">
            ©2025 meu site - meu site
            </p>
      
      </footer>
      
    );
  }
  
  export default Footer;
  