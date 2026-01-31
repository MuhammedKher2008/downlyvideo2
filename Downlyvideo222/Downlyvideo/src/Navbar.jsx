import "./styles/Navbar.css";
import logo3 from "./assets/imgs/logo3.png";
import { Link } from "react-router-dom";
import { useContext, useEffect, useState } from "react";
import { LangContext } from "./DownlyContext";

export default function Navbar() {
  const { lang, setLang, translations } = useContext(LangContext);
  const [active, setActive] = useState(() => {
    return sessionStorage.getItem("activekey") || "Home";
  });

  useEffect(() => {
    sessionStorage.setItem("activekey", active);
  }, [active]);

  return (
    <>
      <div
        className="navbar direction-ltr navbar-expand-lg py-3 fixed-top"
        style={{ backgroundColor: "#02090A" }}
      >
        <div className="container">
          <Link to="/" className="navbar-brand d-flex">
            <img
              style={{ height: "30px" }}
              className="img-fluid"
              src={logo3}
              alt=""
            />
            <div className="">
              <span style={{ color: "#66FFD9" }}>Downly</span>
              <span style={{ color: "#0D6EFD" }}>video</span>
            </div>
          </Link>
          <div className="header-lang ms-auto d-flex align-items-center justify-content-center  mt-lg-0 d-flex d-sm-none">
            <span className="header-lang-select">
              {lang.toUpperCase()}
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="16"
                height="16"
                fill="currentColor"
                className="bi bi-chevron-down"
                viewBox="0 0 16 16"
              >
                <path
                  fillRule="evenodd"
                  d="M1.646 4.646a.5.5 0 0 1 .708 0L8 10.293l5.646-5.647a.5.5 0 0 1 .708.708l-6 6a.5.5 0 0 1-.708 0l-6-6a.5.5 0 0 1 0-.708"
                />
              </svg>
            </span>
            <ul className="header-lang-submenu text-center">
                  {/* English */}
                  <li
                    className="border-bootom lung d-flex align-items-center justify-content-between"
                    onClick={() => setLang("en")}
                  >
                    <span>English</span>
                    <img
                      src="https://flagcdn.com/w20/us.png"
                      alt="en"
                      width="20"
                    />
                  </li>

                  {/* العربية */}
                  <li
                    className="border-bootom lung d-flex align-items-center justify-content-between"
                    onClick={() => setLang("ar")}
                  >
                    <span>العربية</span>
                    <img
                      src="data:image/png;base64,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"
                      alt="ar"
                      width="20"
                    />
                  </li>

                  {/* Türkçe */}
                  <li
                    className="border-bootom lung d-flex align-items-center justify-content-between"
                    onClick={() => setLang("tr")}
                  >
                    <span>Türkçe</span>
                    <img
                      src="https://flagcdn.com/w20/tr.png"
                      alt="tr"
                      width="20"
                    />
                  </li>

                  {/* 日本語 */}
                  <li
                    className="border-bootom lung d-flex align-items-center justify-content-between"
                    onClick={() => setLang("ja")}
                  >
                    <span>日本語</span>
                    <img
                      src="https://flagcdn.com/w20/jp.png"
                      alt="ja"
                      width="20"
                    />
                  </li>

                  {/* 中文 */}
                  <li
                    className="border-bootom lung d-flex align-items-center justify-content-between"
                    onClick={() => setLang("zh")}
                  >
                    <span>中文</span>
                    <img
                      src="https://flagcdn.com/w20/cn.png"
                      alt="zh"
                      width="20"
                    />
                  </li>

                  {/* Русский */}
                  <li
                    className="border-bootom lung d-flex align-items-center justify-content-between"
                    onClick={() => setLang("ru")}
                  >
                    <span>Русский</span>
                    <img
                      src="https://flagcdn.com/w20/ru.png"
                      alt="ru"
                      width="20"
                    />
                  </li>

                  {/* Français */}
                  <li
                    className="border-bootom lung d-flex align-items-center justify-content-between"
                    onClick={() => setLang("fr")}
                  >
                    <span>Français</span>
                    <img
                      src="https://flagcdn.com/w20/fr.png"
                      alt="fr"
                      width="20"
                    />
                  </li>

                  {/* Español */}
                  <li
                    className="border-bootom lung d-flex align-items-center justify-content-between"
                    onClick={() => setLang("es")}
                  >
                    <span>Español</span>
                    <img
                      src="https://flagcdn.com/w20/es.png"
                      alt="es"
                      width="20"
                    />
                  </li>

                  {/* Italiano */}
                  <li
                    className="border-bootom lung d-flex align-items-center justify-content-between"
                    onClick={() => setLang("it")}
                  >
                    <span>Italiano</span>
                    <img
                      src="https://flagcdn.com/w20/it.png"
                      alt="it"
                      width="20"
                    />
                  </li>

                  {/* Deutsch */}
                  <li
                    className="border-bootom lung d-flex align-items-center justify-content-between"
                    onClick={() => setLang("de")}
                  >
                    <span>Deutsch</span>
                    <img
                      src="https://flagcdn.com/w20/de.png"
                      alt="de"
                      width="20"
                    />
                  </li>

                  {/* Português */}
                  <li
                    className="border-bootom lung d-flex align-items-center justify-content-between"
                    onClick={() => setLang("pt")}
                  >
                    <span>Português</span>
                    <img
                      src="https://flagcdn.com/w20/pt.png"
                      alt="pt"
                      width="20"
                    />
                  </li>

                  {/* 한국어 */}
                  <li
                    className="border-bootom lung d-flex align-items-center justify-content-between"
                    onClick={() => setLang("ko")}
                  >
                    <span>한국어</span>
                    <img
                      src="https://flagcdn.com/w20/kr.png"
                      alt="ko"
                      width="20"
                    />
                  </li>

                  {/* اردو */}
                  <li
                    className="border-bootom lung d-flex align-items-center justify-content-between"
                    onClick={() => setLang("ur")}
                  >
                    <span>اردو</span>
                    <img
                      src="https://flagcdn.com/w20/pk.png"
                      alt="ur"
                      width="20"
                    />
                  </li>

                  {/* हिन्दी */}
                  <li
                    className="border-bootom lung d-flex align-items-center justify-content-between"
                    onClick={() => setLang("hi")}
                  >
                    <span>हिन्दी</span>
                    <img
                      src="https://flagcdn.com/w20/in.png"
                      alt="hi"
                      width="20"
                    />
                  </li>

                  {/* Kurdî */}
                  <li
                    className="border-bootom lung fw-bold d-flex align-items-center justify-content-between"
                    onClick={() => setLang("ku")}
                  >
                    <span>Kurdî</span>
                    <img
                      src="data:image/png;base64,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"
                      alt="ku"
                      width="20"
                    />
                  </li>
                </ul>
          </div>
          <button
            className="navbar-toggler"
            type="button"
            data-bs-toggle="offcanvas"
            data-bs-target="#offcanvasNavbar"
            aria-controls="offcanvasNavbar"
          >
            <span className="navbar-toggler-icon"></span>
          </button>
          {/* مقاس الهاتف */}
          <div
            style={{ backgroundColor: "#02090A" }}
            className="offcanvas offcanvas-end"
            id="offcanvasNavbar"
            tabIndex="-1"
            aria-labelledby="offcanvasNavbarLabel"
          >
            <div className="offcanvas-header">
              <h5
                className="offcanvas-title"
                id="offcanvasNavbarLabel"
                style={{ color: "#66FFD9" }}
              >
                Downly
              </h5>
              <button
                type="button"
                className="btn-close btn-close-white"
                data-bs-dismiss="offcanvas"
                aria-label="Close"
              ></button>
            </div>

            <div className="offcanvas-body">
              <ul className="navbar-nav justify-content-center flex-grow-1 pe-3">
                <li className="nav-item me-4">
                  <Link
                    onClick={() => setActive("Home")}
                    to="/"
                    className={`nav-link ${
                      active === "Home" ? "active" : "notactive"
                    }`}
                  >
                    {translations[lang].Home}
                  </Link>
                </li>
                <li className="nav-item me-4">
                  <Link
                    to="/Features"
                    onClick={() => setActive("Features")}
                    className={`nav-link ${
                      active === "Features" ? "active" : "notactive"
                    }`}
                  >
                    {translations[lang].Features}
                  </Link>
                </li>
                <li className="nav-item me-4">
                  <Link
                    to="/About"
                    onClick={() => setActive("About")}
                    className={`nav-link ${
                      active === "About" ? "active" : "notactive"
                    }`}
                  >
                    {translations[lang].About}
                  </Link>
                </li>
                <li className="nav-item me-4">
                  <Link
                    to="/Contact"
                    onClick={() => setActive("Contact")}
                    className={`nav-link ${
                      active === "Contact" ? "active" : "notactive"
                    }`}
                  >
                    {translations[lang].Contact}
                  </Link>
                </li>
              </ul>
              <div className="header-lang d-flex align-items-center justify-content-center mt-3 mt-lg-0 d-none d-sm-flex">
                <span className="header-lang-select">
                  <i class="bi bi-globe"></i> {lang.toUpperCase()}
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="16"
                    height="16"
                    fill="currentColor"
                    className="bi bi-chevron-down"
                    viewBox="0 0 16 16"
                  >
                    <path
                      fillRule="evenodd"
                      d="M1.646 4.646a.5.5 0 0 1 .708 0L8 10.293l5.646-5.647a.5.5 0 0 1 .708.708l-6 6a.5.5 0 0 1-.708 0l-6-6a.5.5 0 0 1 0-.708"
                    />
                  </svg>
                </span>
                <ul className="header-lang-submenu text-center">
                  {/* English */}
                  <li
                    className="border-bootom lung d-flex align-items-center justify-content-between"
                    onClick={() => setLang("en")}
                  >
                    <span>English</span>
                    <img
                      src="https://flagcdn.com/w20/us.png"
                      alt="en"
                      width="20"
                    />
                  </li>

                  {/* العربية - علم الثورة السورية */}
                  <li
                    className="border-bootom lung d-flex align-items-center justify-content-between"
                    onClick={() => setLang("ar")}
                  >
                    <span>العربية</span>
                    <img
                      src="data:image/png;base64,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"
                      alt="ar"
                      width="20"
                    />
                  </li>

                  {/* Türkçe */}
                  <li
                    className="border-bootom lung d-flex align-items-center justify-content-between"
                    onClick={() => setLang("tr")}
                  >
                    <span>Türkçe</span>
                    <img
                      src="https://flagcdn.com/w20/tr.png"
                      alt="tr"
                      width="20"
                    />
                  </li>

                  {/* 日本語 */}
                  <li
                    className="border-bootom lung d-flex align-items-center justify-content-between"
                    onClick={() => setLang("ja")}
                  >
                    <span>日本語</span>
                    <img
                      src="https://flagcdn.com/w20/jp.png"
                      alt="ja"
                      width="20"
                    />
                  </li>

                  {/* 中文 */}
                  <li
                    className="border-bootom lung d-flex align-items-center justify-content-between"
                    onClick={() => setLang("zh")}
                  >
                    <span>中文</span>
                    <img
                      src="https://flagcdn.com/w20/cn.png"
                      alt="zh"
                      width="20"
                    />
                  </li>

                  {/* Русский */}
                  <li
                    className="border-bootom lung d-flex align-items-center justify-content-between"
                    onClick={() => setLang("ru")}
                  >
                    <span>Русский</span>
                    <img
                      src="https://flagcdn.com/w20/ru.png"
                      alt="ru"
                      width="20"
                    />
                  </li>

                  {/* Français */}
                  <li
                    className="border-bootom lung d-flex align-items-center justify-content-between"
                    onClick={() => setLang("fr")}
                  >
                    <span>Français</span>
                    <img
                      src="https://flagcdn.com/w20/fr.png"
                      alt="fr"
                      width="20"
                    />
                  </li>

                  {/* Español */}
                  <li
                    className="border-bootom lung d-flex align-items-center justify-content-between"
                    onClick={() => setLang("es")}
                  >
                    <span>Español</span>
                    <img
                      src="https://flagcdn.com/w20/es.png"
                      alt="es"
                      width="20"
                    />
                  </li>

                  {/* Italiano */}
                  <li
                    className="border-bootom lung d-flex align-items-center justify-content-between"
                    onClick={() => setLang("it")}
                  >
                    <span>Italiano</span>
                    <img
                      src="https://flagcdn.com/w20/it.png"
                      alt="it"
                      width="20"
                    />
                  </li>

                  {/* Deutsch */}
                  <li
                    className="border-bootom lung d-flex align-items-center justify-content-between"
                    onClick={() => setLang("de")}
                  >
                    <span>Deutsch</span>
                    <img
                      src="https://flagcdn.com/w20/de.png"
                      alt="de"
                      width="20"
                    />
                  </li>

                  {/* Português */}
                  <li
                    className="border-bootom lung d-flex align-items-center justify-content-between"
                    onClick={() => setLang("pt")}
                  >
                    <span>Português</span>
                    <img
                      src="https://flagcdn.com/w20/pt.png"
                      alt="pt"
                      width="20"
                    />
                  </li>

                  {/* 한국어 */}
                  <li
                    className="border-bootom lung d-flex align-items-center justify-content-between"
                    onClick={() => setLang("ko")}
                  >
                    <span>한국어</span>
                    <img
                      src="https://flagcdn.com/w20/kr.png"
                      alt="ko"
                      width="20"
                    />
                  </li>

                  {/* اردو */}
                  <li
                    className="border-bootom lung d-flex align-items-center justify-content-between"
                    onClick={() => setLang("ur")}
                  >
                    <span>اردو</span>
                    <img
                      src="https://flagcdn.com/w20/pk.png"
                      alt="ur"
                      width="20"
                    />
                  </li>

                  {/* हिन्दी */}
                  <li
                    className="border-bootom lung d-flex align-items-center justify-content-between"
                    onClick={() => setLang("hi")}
                  >
                    <span>हिन्दी</span>
                    <img
                      src="https://flagcdn.com/w20/in.png"
                      alt="hi"
                      width="20"
                    />
                  </li>

                  {/* Kurdî */}
                  <li
                    className="border-bootom lung fw-bold d-flex align-items-center justify-content-between"
                    onClick={() => setLang("ku")}
                  >
                    <span>Kurdî</span>
                    <img
                      src="data:image/png;base64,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"
                      alt="ku"
                      width="20"
                    />
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
