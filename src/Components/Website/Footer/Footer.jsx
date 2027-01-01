import { Container } from "react-bootstrap";
import { Link } from "react-router-dom";
import "./Footer.css";

export default function Footer() {
  return (
    <footer className="website-footer">
      <div className="footer-wave"></div>

      <Container>
        <div className="footer-content">
          {/* Logo and description */}
          <div className="footer-about">
            <Link to="/" className="footer-logo">
              <span className="footer-logo-icon">✦</span>
              Shamir
            </Link>

            <p>
              اكتشف عالم العناية والجمال.
              <br />
              منتجات مختارة لتمنحك عناية تستحقها.
            </p>

            <div className="footer-social">
              <a href="https://www.facebook.com/" target="_blank" rel="noreferrer" aria-label="Facebook">
                f
              </a>
              <a href="https://www.instagram.com/" target="_blank" rel="noreferrer" aria-label="Instagram">
                ◎
              </a>
              <a href="https://www.youtube.com/" target="_blank" rel="noreferrer" aria-label="YouTube">
                ▶
              </a>
            </div>
          </div>

          {/* Quick links */}
          <div className="footer-links">
            <h5>روابط سريعة</h5>
            <Link to="/">الرئيسية</Link>
            <Link to="/shop">تسوق الآن</Link>
          </div>

          {/* Customer service */}
          <div className="footer-links">
            <h5>خدمة العملاء</h5>
            <Link to="/shop">تصفح المنتجات</Link>
            <a href="mailto:">تواصل معنا عبر البريد</a>
          </div>

          {/* Newsletter */}
          <div className="footer-newsletter">
            <h5>ابقَ على اطلاع</h5>
            <p>
              تابعنا لتتعرف على المنتجات والعروض الجديدة.
            </p>

            <Link to="/shop" className="footer-shop-button">
              اكتشف منتجاتنا
              <span> ← </span>
            </Link>
          </div>
        </div>

        <div className="footer-bottom">
          <p>
            © {new Date().getFullYear()} Shamir. جميع الحقوق محفوظة.
          </p>

          <span>صُنع بعناية ♡</span>
        </div>
      </Container>
    </footer>
  );
}