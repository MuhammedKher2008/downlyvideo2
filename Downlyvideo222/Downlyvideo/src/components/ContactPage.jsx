import React, { useState, useContext } from "react";
import { LangContext } from "../DownlyContext";
import InteractiveBackground from "../InteractiveBackground";
import "../styles/ContactPage.css";
export default function ContactPage() {
  const [selectedType, setSelectedType] = useState("Inquiry");
  const { lang, translations } = useContext(LangContext);

  return (
    <>
      <InteractiveBackground />
      <div
        className="container-fluid min-vh-100 py-5 text-white font-monospace"
        style={{ marginTop: "3rem" }}
      >
        <div className="container text-center mb-5">
          <h1
            className="display-4 fw-bold mb-3"
            style={{
              color: "rgba(66, 253, 197, 0.7)",
              textShadow: "0 0 20px rgba(0, 255, 191, 0.3)",
            }}
          >
            {translations[lang].titlecontact}
          </h1>
          <p className="text-secondary mx-auto col-md-8 col-md-6 lead fs-6">
            {translations[lang].desccontact}
          </p>
        </div>

        <div className="container-fluid">
          <div className="row justify-content-center g-4">
            <div className="col-md   d-none d-sm-inline">
            <div
              className="w-100 "
              style={{
                backgroundColor: "white",
                height: "100%",
                display: "flex",
                justifyContent: "center",
                alignItems: "center",
              }}
            >
              <h1 className="text-dark">اعلان</h1>
            </div>
          </div>
            <div className="col-md-7 contact-shadow">
              <div
                className="card  border-secondary p-4 rounded-4"
                style={{ backgroundColor: "#1a1a1a" }}
              >
                <div className="mb-4">
                  <label className="form-label text-secondary small mb-2">
                    {translations[lang].labelname}{" "}
                  </label>
                  <div className="input-group">
                    <span className="input-group-text bg-dark border-secondary text-secondary">
                      <i className="fa-regular fa-user"></i>
                    </span>
                    <input
                      type="text"
                      className="form-control bg-dark border-secondary text-white shadow-none"
                      placeholder={translations[lang].phname}
                    />
                  </div>
                </div>

                <div className="mb-4">
                  <label className="form-label text-secondary small mb-2">
                    {translations[lang].labelemail}
                  </label>
                  <div className="input-group">
                    <span className="input-group-text bg-dark border-secondary text-secondary">
                      <i className="fa-regular fa-envelope"></i>
                    </span>
                    <input
                      type="email"
                      className="form-control bg-dark border-secondary text-white shadow-none"
                      placeholder={translations[lang].phemail}
                    />
                  </div>
                </div>

                <div className="mb-4">
                  <label className="form-label text-secondary small mb-2 ">
                    {translations[lang].labeltype}
                  </label>

                  <div className="row g-2 ">
                    {[
                      {
                        id: "Inquiry",
                        label: translations[lang].typeinquiry,
                        icon: "fa-regular fa-circle-question",
                        active: {
                          color: "#3B82F6",
                          bg: "#1A2E42",
                        },
                      },
                      {
                        id: "Complaint",
                        label: translations[lang].typecomplaint,
                        icon: "fa-solid fa-circle-exclamation",
                        active: {
                          color: "#EF4444",
                          bg: "#31272D",
                        },
                      },                      
                      {
                        id: "Suggestion",
                        label: translations[lang].typesuggestion,
                        icon: "fa-regular fa-lightbulb",
                        active: {
                          color: "#10B981",
                          bg: "#143431",
                        },
                      },
                    ].map((type) => {
                      const isSelected = selectedType === type.id;

                      const styles = {
                        color: isSelected ? type.active.color : "#66FFD9",
                        borderColor: isSelected ? type.active.color : "#136A5C",
                        backgroundColor: isSelected
                          ? type.active.bg
                          : "#1B2A32",
                      };

                      return (
                        <div key={type.id} className="col text-center">
                          <button
                            type="button"
                            onClick={() => setSelectedType(type.id)}
                            className="btn w-100 py-3 rounded-3 transition-all"
                            style={{
                              ...styles,
                              borderWidth: "1px",
                              borderStyle: "solid",
                            }}
                          >
                            <div className="">
                              <i
                                className={`${type.icon}  fs-4 mb-2 text-center`}
                                style={{ color: styles.color }}
                              ></i>
                            </div>

                            <span
                              className="small fw-bold"
                              style={{ color: styles.color }}
                            >
                              {type.label}
                            </span>
                          </button>
                        </div>
                      );
                    })}
                  </div>
                </div>

                <div
                // ana
                className="mb-4 ">
                  <label className="form-label text-secondary small mb-2 ">
                    {translations[lang].labelmessage}
                  </label>
                  <div
                  style={{border:`${selectedType === "Complaint" && "#EF4444" || selectedType === "Inquiry" && "#3B82F6" || selectedType === "Suggestion" && "#10B981"} solid 1.7px`,}}
                  className="input-group rounded-3">
                    <span
                      style={{ border: "none" }}
                      className="input-group-text rounded-4  bg-dark border-secondary text-secondary align-items-start pt-3"
                    >
                      <i className="fa-regular fa-comment-dots" style={{color:selectedType === "Complaint" && "#EF4444" || selectedType === "Inquiry" && "#3B82F6" || selectedType === "Suggestion" && "#10B981"}}></i>
                    </span>
                    <textarea
                      className="form-control rounded-3 bg-dark border-secondary shadow-none"
                      rows="5"
                      placeholder={translations[lang].phmessage}
                      style={{ resize: "none", border: "none",color:selectedType === "Complaint" && "#EF4444" || selectedType === "Inquiry" && "#3B82F6" || selectedType === "Suggestion" && "#10B981",
                        fontWeight:"400"
                       }}
                    ></textarea>
                  </div>
                </div>

                <button
                  className="btn  btn-success w-100 py-3 rounded-3 fw-bold shadow-sm d-flex align-items-center justify-content-center gap-2 border-0"
                  style={{
                    background: "linear-gradient(90deg, #10b981, #34d399)",
                  }}
                >
                  <i className="fa-solid fa-paper-plane"></i>{" "}
                  {translations[lang].btnsend}
                </button>
              </div>
            </div>
            <div className="col-md   d-none d-sm-inline">
            <div
              className="w-100 "
              style={{
                backgroundColor: "white",
                height: "100%",
                display: "flex",
                justifyContent: "center",
                alignItems: "center",
              }}
            >
              <h1 className="text-dark">اعلان</h1>
            </div>
          </div>
            {/* 
            <div className="col-md-4 contact-shadow">
              <div
                className="card  border-secondary p-3 h-100 text-center"
                style={{ backgroundColor: "#1a1a1a" }}
              >
                <p className="text-muted small text-uppercase ls-1 mb-4">
                  {translations[lang].txtad}
                </p>
                <div className="bg-dark bg-opacity-50 border border-secondary rounded-4 d-flex flex-column align-items-center justify-content-center flex-grow-1 py-5">
                  <i className="fa-solid fa-bullhorn text-danger fs-1 mb-3"></i>
                  <div className="text-info fw-medium">
                    {translations[lang].txtyourad}
                  </div>
                  <div className="text-secondary small">300x250</div>
                </div>
              </div>
            </div> */}
          </div>
          <div className="col-md-12 mt-3">
               <div
              className="w-100 "
              style={{
                backgroundColor: "white",
                height: "100px",
                display: "flex",
                justifyContent: "center",
                alignItems: "center",
              }}
            >
              <h1 className="text-dark">اعلان</h1>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
