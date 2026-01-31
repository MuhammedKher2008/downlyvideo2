import "../styles/Feature.css";
import { useContext } from "react";
import { LangContext } from "../DownlyContext";
import InteractiveBackground from "../InteractiveBackground";

export default function Features() {
  const { lang, translations } = useContext(LangContext);

  return (
    <>
      <InteractiveBackground />
      <div className="container-fluid" style={{marginTop:"5.3rem"}} >
        <div className="row ">
          <div
            style={{ width: "300px", height: "600px" }}
            className="col-md   d-none d-sm-inline"
          >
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
              <h1>اعلان</h1>
            </div>
          </div>
          <div className="col-md-8">
            <div className="text-center">
              <h2
                className=""
                style={{
                  color: "#1CD8A2",
                  textShadow: "2px 2px 25px #1CD8A2",
                  fontSize: "2.25rem",
                  lineHeight: "2.5rem",
                }}
              >
                {translations[lang].Features}
              </h2>

              <p className="mt-4" style={{ color: "#7AB8A8" }}>
                {translations[lang].FeaturesDesc}
              </p>
            </div>

            <div className="row justify-content-center ">
              <div className="col-lg-4 col-12 my-3 ">
                <div className="platform-card h-100">
                  <div className="icon-box">
                    <i className="fa-solid fa-earth-africa"></i>
                  </div>
                  <h3 className="title">{translations[lang].card1title}</h3>
                  <p className="description">{translations[lang].card11desc}</p>
                </div>
              </div>

              <div className="col-lg-4 col-12 my-3">
                <div className="platform-card h-100 ">
                  <div className="icon-box">
                    <i className="fa-solid fa-layer-group"></i>
                  </div>
                  <h3 className="title">{translations[lang].card2title}</h3>
                  <p className="description">{translations[lang].card2desc}</p>
                </div>
              </div>

              <div className="col-lg-4 col-12 my-3">
                <div className="platform-card h-100">
                  <div className="icon-box">
                    <i className="fa-solid fa-sliders"></i>
                  </div>
                  <h3 className="title">{translations[lang].card3title}</h3>
                  <p className="description">{translations[lang].card3desc}</p>
                </div>
              </div>

              <div className="col-lg-4 col-12 my-3">
                <div className="platform-card h-100">
                  <div className="icon-box">
                    <i className="fa-solid fa-list"></i>
                  </div>
                  <h3 className="title">{translations[lang].card4title}</h3>
                  <p className="description">{translations[lang].card4desc}</p>
                </div>
              </div>

              <div className="col-lg-4 col-12 my-3">
                <div className="platform-card h-100">
                  <div className="icon-box">
                    <i className="fa-solid fa-bolt"></i>
                  </div>
                  <h3 className="title">{translations[lang].card5title}</h3>
                  <p className="description">{translations[lang].card5desc}</p>
                </div>
              </div>

              <div className="col-lg-4 col-12 my-3">
                <div className="platform-card h-100">
                  <div className="icon-box">
                    <i className="fa-solid fa-shield-halved"></i>
                  </div>
                  <h3 className="title">{translations[lang].card6title}</h3>
                  <p className="description">{translations[lang].card6desc}</p>
                </div>
              </div>

              <div className="col-lg-4 col-12 my-3">
                <div className="platform-card h-100">
                  <div className="icon-box">
                    <i className="fa-solid fa-mobile-screen"></i>
                  </div>
                  <h3 className="title">{translations[lang].card7title}</h3>
                  <p className="description">{translations[lang].card7desc}</p>
                </div>
              </div>
                 {/* تم اخفاء هذا الكارت بسبب انه ميزته سيتم اضافتها في التحديث القادم و غير متوفره حاليه */}
              <div className="col-lg-4 col-12 my-3 d-none">
                <div className="platform-card h-100">
                  <div className="icon-box">
                    <i className="fa-solid fa-clock-rotate-left"></i>
                  </div>
                  <h3 className="title">{translations[lang].card8title}</h3>
                  <p className="description">{translations[lang].card8desc}</p>
                </div>
              </div>

              <div className="col-lg-4 col-12 my-3">
                <div className="platform-card h-100">
                  <div className="icon-box">
                    <i className="fa-solid fa-layer-group"></i>
                  </div>
                  <h3 className="title">{translations[lang].card9title}</h3>
                  <p className="description">{translations[lang].card9desc}</p>
                </div>
              </div>

              <div className="col-lg-4 col-12 my-3 ">
                <div className="platform-card h-100">
                  <div className="icon-box">
                    <i className="fa-solid fa-clock"></i>
                  </div>
                  <h3 className="title">{translations[lang].card10title}</h3>
                  <p className="description">{translations[lang].card10desc}</p>
                </div>
              </div>
            </div>
          </div>
          <div
            style={{ width: "300px", height: "600px" }}
            className="col-md   d-none d-sm-inline"
          >
            <div
              className="w-100 "
              style={{
                backgroundColor: "white",
                height: "100%",
                display: "flex",
                justifyContent: "center",
                alignItems: "center",
                maxwidth: "300px",
                maxheight: "600px",
              }}
            >
              <h1>اعلان</h1>
            </div>
          </div>
        </div>
      </div>
      <div className="container-fluid" >
        <div className="row ">
          <div className="col-md-12" >
            <div
              className="bg-white text-dark "
              style={{
                display: "flex",
                justifyContent: "center",
                alignItems: "center",
                height:"200px"
              }}
            >
              <div className="h1">Ad</div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
