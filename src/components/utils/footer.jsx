import React from "react";
import { Link } from "react-router-dom";
import elsokLogo from "../../img/core-img/elsok-logo.svg";

const Footer = () => {
  return (
    <footer className="elsok-footer">
      <div className="container">
        <div className="row">
          {/* Brand + contact */}
          <div className="col-12 col-md-6 col-lg-4 mb-4">
            <div className="f-brand">
              <img src={elsokLogo} width="90" alt="السوق" className="mb-3" />
              <p>
                السوق - منصتك للإعلانات العقارية. شقق، فلل، أراضي ومحلات
                تجارية للبيع والإيجار في جميع المدن.
              </p>
              <div className="f-social mt-3">
                <a
                  href="https://www.facebook.com/elsok.net/"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <i className="fa fa-facebook"></i>
                </a>
                <a href="#">
                  <i className="fa fa-whatsapp"></i>
                </a>
                <a href="#">
                  <i className="fa fa-instagram"></i>
                </a>
              </div>
            </div>
          </div>

          {/* Browse */}
          <div className="col-6 col-md-3 col-lg-2 mb-4">
            <h6 className="f-title">تصفح العقارات</h6>
            <ul>
              <li><Link to="/listings">كل الإعلانات</Link></li>
              <li><Link to="/listings?listing_type=sale">للبيع</Link></li>
              <li><Link to="/listings?listing_type=rent">للإيجار</Link></li>
              <li><Link to="/listings?property_type=apartment">شقق</Link></li>
              <li><Link to="/listings?property_type=villa">فلل</Link></li>
              <li><Link to="/listings?property_type=land">أراضي</Link></li>
            </ul>
          </div>

          {/* Account */}
          <div className="col-6 col-md-3 col-lg-2 mb-4">
            <h6 className="f-title">حسابك</h6>
            <ul>
              <li><Link to="/signin">تسجيل الدخول</Link></li>
              <li><Link to="/signup">حساب جديد</Link></li>
              <li><Link to="/my-listings">إعلاناتي</Link></li>
              <li><Link to="/my-listings/new">أضف إعلان</Link></li>
              <li><Link to="/dashboard">لوحة التحكم</Link></li>
            </ul>
          </div>

          {/* Contact */}
          <div className="col-12 col-md-6 col-lg-4 mb-4">
            <h6 className="f-title">تواصل معنا</h6>
            <ul className="f-contact">
              <li>
                <i className="icofont-location-pin"></i>
                <span>حيفا</span>
              </li>
              <li>
                <i className="icofont-ui-call"></i>
                <span dir="ltr">052-2264702</span>
              </li>
              <li>
                <i className="icofont-envelope"></i>
                <span dir="ltr">elsok.group@gmail.com</span>
              </li>
              <li>
                <i className="icofont-clock-time"></i>
                <span>الأحد - الخميس: 9:00 - 18:00</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="f-bottom">
          <p>
            © {new Date().getFullYear()} السوق - جميع الحقوق محفوظة |{" "}
            <Link to="/contact-us">اتصل بنا</Link>
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
