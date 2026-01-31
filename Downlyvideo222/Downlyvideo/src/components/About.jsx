import { useContext } from "react";
import { LangContext } from "../DownlyContext";
import InteractiveBackground from "../InteractiveBackground";
import "../styles/About.css";
export default function About() {
  const { lang, translations } = useContext(LangContext);

  return (
    <>
      <InteractiveBackground />
      <main className="about">
        {/* ABOUT SECTION */}
        <section className="" style={{ marginTop: "1.5rem" }}>
          <div className="container-fluid py-5">
            <div className="row text-center mb-5 justify-content-center ">
              <div className="col-md-12">
                <h2
                  className="fw-bold mb-3"
                  style={{ color: "#1BDC99", fontSize: "2.5rem" }}
                >
                  {translations[lang].title}
                </h2>
              </div>

              <div className="col-md-8">
                <p
                  style={{
                    color: "#cfeee8",
                    fontSize: "1.1rem",
                    opacity: 0.85,
                  }}
                >
                  {translations[lang].subtitle}
                </p>
              </div>
            </div>

            <div className="row justify-content-center ">
              <div
                style={{ width: "300px", height: "600px" }}
                className="col-md    d-none d-sm-inline"
              >
                <div
                  className="w-100  "
                  style={{
                    backgroundColor: "white",
                    height: "100%",
                    display: "flex",
                    justifyContent: "center",
                    alignItems: "center",
                  }}
                >
                  <h1>اعلان</h1>
                </div>
              </div>
              <div className="col-md-8">
                <div className="row g-4 mb-5">
                  <div className="col-md-6 col-lg-4 mb-4">
                    <div className="text-center platform-card h-100">
                      <div style={{ fontSize: "2.5rem", marginBottom: "16px" }}>
                        📱
                      </div>
                      <h5 style={{ color: "#3fffdc", fontSize: "1.1rem" }}>
                        {translations[lang].platformsTitle}
                      </h5>
                      <p style={{ color: "#cfeee8", opacity: 0.85 }}>
                        {translations[lang].platformsDesc}
                      </p>
                    </div>
                  </div>

                  <div className="col-md-6 col-lg-4 mb-4">
                    <div className="text-center platform-card h-100">
                      <div style={{ fontSize: "2.5rem", marginBottom: "16px" }}>
                        ⚡
                      </div>
                      <h5 style={{ color: "#3fffdc", fontSize: "1.1rem" }}>
                        {translations[lang].fastTitle}
                      </h5>
                      <p style={{ color: "#cfeee8", opacity: 0.85 }}>
                        {translations[lang].fastDesc}
                      </p>
                    </div>
                  </div>

                  <div className="col-md-6 col-lg-4 mb-4">
                    <div className="text-center platform-card h-100">
                      <div style={{ fontSize: "2.5rem", marginBottom: "16px" }}>
                        🔒
                      </div>
                      <h5 style={{ color: "#3fffdc", fontSize: "1.1rem" }}>
                        {translations[lang].secureTitle}
                      </h5>
                      <p style={{ color: "#cfeee8", opacity: 0.85 }}>
                        {translations[lang].secureDesc}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
              <div
                style={{ width: "300px", height: "600px" }}
                className="col-md    d-none d-sm-inline"
              >
                <div
                  className="w-100  "
                  style={{
                    backgroundColor: "white",
                    height: "100%",
                    display: "flex",
                    justifyContent: "center",
                    alignItems: "center",
                  }}
                >
                  <h1>اعلان</h1>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* HOW TO USE SECTION */}
        <section className="">
          <div className="container ">
            <div className="row justify-content-center ">
              <div className="col-md-12 text-center">
                <h1 className="fw-bold" style={{ color: "#1ED798" }}>
                  {translations[lang].title2}
                </h1>
                <p style={{ color: "#77B3A4" }}>
                  {translations[lang].Downloadvideos}
                </p>
              </div>
            </div>
            <div className="row text-center ">
              <div className="col">
                <h2
                  className="fw-bold "
                  style={{ color: "#3fffdc", fontSize: "2.5rem" }}
                >
                  {translations[lang].howTitle}
                </h2>
                <p
                  style={{
                    color: "#cfeee8",
                    fontSize: "1.1rem",
                    opacity: 0.85,
                  }}
                >
                  {translations[lang].howSubtitle}
                </p>
              </div>
            </div>
            <div className="row d-none d-sm-flex justify-content-center ">
              <div className="col-md-5 my-3  ">
                <div className="platform-card h-100 ">
                  <div className="icon-box">
                    <i className="fa-solid fa-link"></i>
                  </div>
                  <h3 className="title">{translations[lang].step1Title}</h3>
                  <p className="description">{translations[lang].step1Desc}</p>
                </div>
              </div>
              <div className="col-md-2 d-flex justify-content-center align-items-center">
                <i
                  className={`bi ${lang === "ar" ? "bi-arrow-left" : "bi-arrow-right"} text-white`}
                  style={{ fontSize: "3rem" }}
                ></i>
              </div>
              <div className="col-md-5  my-3 ">
                <div className="platform-card h-100 ">
                  <div className="icon-box">
                    <i className="fa-solid fa-gear"></i>
                  </div>
                  <h3 className="title">{translations[lang].step2Title}</h3>
                  <p className="description">
                    {translations[lang].Selectvideooraudio}
                  </p>
                </div>
                <div className=" mt-3 d-flex justify-content-center ">
                  <i
                    className="bi bi-arrow-down text-white "
                    style={{
                      display: "flex",
                      alignItems: "center",
                      fontSize: "3rem",
                    }}
                  ></i>
                </div>
              </div>
              <div className="col-md-5   mt-5 ">
                <div className="platform-card h-100 ">
                  <div className="icon-box">
                    <i className="fa-regular fa-circle-check"></i>
                  </div>
                  <h3 className="title">{translations[lang].step4Title}</h3>
                  <p className="description">
                    {translations[lang].Yourvideoor}
                  </p>
                </div>
                <i
                  className="bi bi-arrow-down-left text-white "
                  style={{
                    display: "flex",
                    fontSize: "2rem",
                    opacity: "0",
                  }}
                ></i>
              </div>
              <div className="col-md-2 d-flex justify-content-center align-items-center">
                <i
                  className={`bi ${lang === "ar" ? "bi-arrow-right" : "bi-arrow-left"} text-white`}
                  style={{ fontSize: "3rem" }}
                ></i>
              </div>
              <div className="col-md-5   mt-5 ">
                <div className="platform-card h-100 ">
                  <div className="icon-box">
                    <i className="fa-solid fa-download"></i>
                  </div>
                  <h3 className="title">{translations[lang].step3Title}</h3>
                  <p className="description">
                    {translations[lang].Hitthedownloadbutton}
                  </p>
                </div>
              </div>
            </div>
            {/* mobile */}
            <div className="row d-flex   d-sm-none justify-content-center ">
              <div className="col-md-5 mt-4  ">
                <div className="platform-card h-100 ">
                  <div className="icon-box">
                    <i className="fa-solid fa-link"></i>
                  </div>
                  <h3 className="title">{translations[lang].step1Title}</h3>
                  <p className="description">{translations[lang].step1Desc}</p>
                </div>
              </div>
              <div className="text-center">
                <i
                  className="bi bi-arrow-down text-white "
                  style={{
                    alignItems: "center",
                    fontSize: "3rem",
                  }}
                ></i>
              </div>
              <div className="col-md-5 mt-4  ">
                <div className="platform-card h-100 ">
                  <div className="icon-box">
                    <i className="fa-solid fa-gear"></i>
                  </div>
                  <h3 className="title">{translations[lang].step2Title}</h3>
                  <p className="description">
                    {translations[lang].Selectvideooraudio}
                  </p>
                </div>
              </div>
              <div className="text-center">
                <i
                  className="bi bi-arrow-down text-white "
                  style={{
                    alignItems: "center",
                    fontSize: "3rem",
                  }}
                ></i>
              </div>
              <div className="col-md-5 mt-4     ">
                <div className="platform-card h-100 ">
                  <div className="icon-box">
                    <i className="fa-regular fa-circle-check"></i>
                  </div>
                  <h3 className="title">{translations[lang].step4Title}</h3>
                  <p className="description">
                    {translations[lang].Yourvideoor}
                  </p>
                </div>
              </div>
              <div className="text-center">
                <i
                  className="bi bi-arrow-down text-white "
                  style={{
                    alignItems: "center",
                    fontSize: "3rem",
                  }}
                ></i>
              </div>
              <div className="col-md-5 mt-4   ">
                <div className="platform-card h-100 ">
                  <div className="icon-box">
                    <i className="fa-solid fa-download"></i>
                  </div>
                  <h3 className="title">{translations[lang].step3Title}</h3>
                  <p className="description">
                    {translations[lang].Hitthedownloadbutton}
                  </p>
                </div>
              </div>
            </div>
            {/* <div className="row">
              <div className="col-md-8 offset-lg-2">
                <div style={{ position: "relative" }}>
                  <div
                    style={{
                      position: "absolute",
                      left: "50%",
                      top: 0,
                      bottom: 0,
                      width: "2px",
                      background: "rgba(63, 255, 220, 0.2)",
                      transform: "translateX(-50%)",
                    }}
                  ></div>

                  {[
                    {
                      num: translations[lang].Step1,
                      title: translations[lang].step1Title,
                      desc: translations[lang].step1Desc,
                      icon: "fa-solid fa-link",
                    },
                    {
                      num: translations[lang].Step2,
                      title: translations[lang].step2Title,
                      desc: translations[lang].Selectvideooraudio,
                      icon: "fa-solid fa-gear",
                    },
                    {
                      num: translations[lang].Step3,
                      title: translations[lang].step3Title,
                      desc: translations[lang].Hitthedownloadbutton,
                      icon: "fa-solid fa-download",
                    },
                    {
                      num: translations[lang].Step4,
                      title: translations[lang].step4Title,
                      desc: translations[lang].Yourvideoor,
                      icon: "fa-regular fa-circle-check",
                    },
                  ].map((step, index) => (
                    <div
                      key={index}
                      className="row mb-5"
                      style={{ position: "relative", zIndex: 1 }}
                    >
                      <div className="col-12">
                        <div className="text-center">
                          <div>
                            <p style={{ fontSize: "0.8rem", color: "orange" }}>
                              {step.num}
                            </p>
                          </div>
                          <h6
                            style={{
                              color: "#1ED697",
                              fontSize: "1.1rem",
                              fontWeight: 600,
                              marginBottom: "10px",
                              textShadow: "0 0 10px rgba(120, 180, 255, 0.35)",
                            }}
                          >
                            {step.title}
                          </h6>

                          <p
                            style={{
                              color: "white",   
                              opacity:"0.85"                           
                            }}
                          >
                            {step.desc}
                          </p>

                          <div
                            className="rounded-4"
                            style={{
                              backgroundColor: "#152127",
                              color: "#22E2B7",
                              display: "inline-flex",
                              alignItems: "center",
                              justifyContent: "center",
                              width: "62px",
                              height: "62px",
                              border: "#0B9275 solid 2px",
                            }}
                          >
                            <i className={`${step.icon} fs-4`}></i>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div> */}
          </div>
        </section>
        <div className="col-md-12 mt-4  d-flex justify-content-center ">
          <div
            className="bg-white"
            style={{
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
              height: "250px",
              width: "300px",
            }}
          >
            اعلان
          </div>
        </div>
        {/* FAQ SECTION */}
        <section className="mt-5">
          <div className="container ">
            <div className="row  justify-content-center ">
              <div className="col-md-12">
                <div className="text-center">
                  <h1 className="fw-bold" style={{ color: "#1ED2AB" }}>
                    {translations[lang].FrequentlyAskedQuestions}
                  </h1>
                  <p style={{ color: "#7AB8A8" }}>
                    {translations[lang].Findanswersto}
                  </p>
                </div>
              </div>
            </div>
            <div className="row text-center ">
              <div className="col">
                <h2
                  className="fw-bold mb-3"
                  style={{ color: "#3fffdc", fontSize: "2.5rem" }}
                >
                  {translations[lang].faqTitle}
                </h2>
                <p
                  style={{
                    color: "#cfeee8",
                    fontSize: "1.1rem",
                    opacity: 0.85,
                  }}
                >
                  {translations[lang].faqSubtitle}
                </p>
              </div>
            </div>

            <div className="row">
              <div className="col-lg-8 offset-lg-2">
                <div className="accordion" id="faqAccordion">
                  <div
                    className="accordion-item"
                    style={{
                      background: "linear-gradient(180deg, #0f2f2b, #0a1418)",
                      border: "1px solid rgba(63, 255, 220, 0.15)",
                      borderRadius: "10px",
                      marginBottom: "12px",
                    }}
                  >
                    <h2 className="accordion-header">
                      <button
                        className="accordion-button fw-bold"
                        type="button"
                        data-bs-toggle="collapse"
                        data-bs-target="#faq1"
                        style={{ color: "#F8B721" }}
                      >
                        {translations[lang].q1}
                      </button>
                    </h2>
                    <div
                      id="faq1"
                      className="accordion-collapse collapse show"
                      data-bs-parent="#faqAccordion"
                    >
                      <div
                        className="accordion-body"
                        style={{
                          background: "rgba(63, 255, 220, 0.05)",
                          color: "#cfeee8",
                          borderTop: "1px solid rgba(63, 255, 220, 0.15)",
                        }}
                      >
                        {translations[lang].a1}
                      </div>
                    </div>
                  </div>

                  <div
                    className="accordion-item"
                    style={{
                      background: "linear-gradient(180deg, #0f2f2b, #0a1418)",
                      border: "1px solid rgba(63, 255, 220, 0.15)",
                      borderRadius: "10px",
                      marginBottom: "12px",
                    }}
                  >
                    <h2 className="accordion-header">
                      <button
                        className="accordion-button fw-bold collapsed"
                        type="button"
                        data-bs-toggle="collapse"
                        data-bs-target="#faq2"
                        style={{ color: "#F8B721" }}
                      >
                        {translations[lang].q2}
                      </button>
                    </h2>
                    <div
                      id="faq2"
                      className="accordion-collapse collapse"
                      data-bs-parent="#faqAccordion"
                    >
                      <div
                        className="accordion-body"
                        style={{
                          background: "rgba(63, 255, 220, 0.05)",
                          color: "#cfeee8",
                          borderTop: "1px solid rgba(63, 255, 220, 0.15)",
                        }}
                      >
                        {translations[lang].a2}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>
    </>
  );
}
