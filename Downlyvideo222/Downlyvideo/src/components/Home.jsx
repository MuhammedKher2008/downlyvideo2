import "../styles/Home.css"
import { useContext, useState, useEffect } from "react";
import { LangContext } from "../DownlyContext";
import InteractiveBackground from "../InteractiveBackground";
export default function Home() {
  const [videoAudio, setVideoAudio] = useState("Video");
  const { lang, translations } = useContext(LangContext);
  const [single, setSingle] = useState("Single");
  const [batchUrls, setBatchUrls] = useState([""]);
  const addAnotherUrl = () => {
    setBatchUrls([...batchUrls, ""]);
  };
  const handleUrlChange = (index, value) => {
    const updatedUrls = [...batchUrls];
    updatedUrls[index] = value;
    setBatchUrls(updatedUrls);
  };
  const removeUrl = (index) => {
    setBatchUrls(batchUrls.filter((_, i) => i !== index));
  };
  const [shake, setShake] = useState(false);

  const clearall = () => {
    if (batchUrls.length === 1) {
      setShake(false);
      setTimeout(() => setShake(true), 10);
      return;
    }

    setBatchUrls([""]);
  };

  return (
    <>
      <InteractiveBackground />
      <div className="container-fluid   " style={{ marginTop: "4.8rem" }}>
        <div className="col-md-12 mt-4">
          {/* <div
            className="bg-white"
            style={{
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
            }}
          >
            اعلان
          </div> */}
        </div>
        <div className="row justify-content-center mt-3 ">
          <div className="col-md-5">
            <div className="text-center">
              <h1 className="fw-bold" style={{ color: "#66FFD9" }}>
                {translations[lang].EffortlessDownloads}
              </h1>
            </div>
            <p
              className="mt-3 fw-bold text-import"
              style={{ fontSize: "0.8rem", color: "#7AB8A8" }}
            >
              {translations[lang].FastSecure}
            </p>
          </div>
        </div>
        {/*  Ad*/}
        <div className="row justify-content-center">
          <div style={{width:"300px",height:"600px"}} className="col-md    d-none d-sm-inline">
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
          {/* <div  className="col-md-12 py-3 d-inline d-sm-none">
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
              اعلان
            </div>
          </div> */}
          <div className="col-md-7 ">
            <div className="d-inline  d-sm-none text-white"></div>
            <div
              className="p-4 rounded-4 "
              style={{
                border: "#DEE2E6 solid 1px",
                backgroundColor: "#121B20",
              }}
            >
              <div className="row">
                {/*بوتونات تحديد فيديو ام صوت  */}
                <div className="col-md-6 col-6">
                  <div className="">
                    <button
                      onClick={() => setVideoAudio("Video")}
                      style={{
                        border: "none",
                        background:
                          videoAudio === "Video"
                            ? "linear-gradient(90deg, #27b9b5 0%, #35d779 100%)"
                            : "",
                        backgroundColor:
                          videoAudio === "Video" ? "" : "#1B2A32",
                        color: videoAudio === "Video" ? " #1B2A32" : "#66FFD9",
                      }}
                      className="w-100 rounded-3 p-3"
                    >
                      <i className="fa-solid fa-video"></i>{" "}
                      {translations[lang].Video}
                    </button>
                  </div>
                </div>
                <div className="col-md-6 col-6">
                  <div className="">
                    <button
                      onClick={() => setVideoAudio("Audio Only")}
                      style={{
                        border: "none",
                        background:
                          videoAudio === "Audio Only"
                            ? "linear-gradient(90deg, #27b9b5 0%, #35d779 100%)"
                            : "",
                        backgroundColor:
                          videoAudio === "Audio Only" ? "" : "#1B2A32",
                        color:
                          videoAudio === "Audio Only" ? " #1B2A32" : "#66FFD9",
                      }}
                      className="w-100 rounded-3 p-3"
                    >
                      <i className="fa-solid fa-music"></i>{" "}
                      {translations[lang].Audio}
                    </button>
                  </div>
                </div>
                {/* تحديد ليست او سنجل او كزا فيديو */}
                <div className="d-flex mt-4 gap-1">
                  <button
                    style={{
                      backgroundColor:
                        single === "Single" ? "#0F4A41" : "#131E24",
                      border:
                        single === "Single"
                          ? "#00FFBF solid 1px"
                          : "#0E6252 solid 1px",
                      color: "#4BC8AB",
                    }}
                    onClick={() => setSingle("Single")}
                    className="w-100 py-1 rounded-3"
                  >
                    <i class="fa-solid fa-download"></i>{" "}
                    {translations[lang].Single}
                  </button>
                  <button
                    style={{
                      backgroundColor:
                        single === "Playlist" ? "#0F4A41" : "#131E24",
                      border:
                        single === "Playlist"
                          ? "#00FFBF solid 1px"
                          : "#0E6252 solid 1px",
                      color: "#4BC8AB",
                    }}
                    onClick={() => setSingle("Playlist")}
                    className={`w-100 py-1 rounded-3 ${
                      lang === "ar" && "font"
                    }`}
                  >
                    <i class="fa-solid fa-indent"></i>{" "}
                    {translations[lang].Playlist}
                  </button>
                  <button
                    style={{
                      backgroundColor:
                        single === "Batch" ? "#0F4A41" : "#131E24",
                      border:
                        single === "Batch"
                          ? "#00FFBF solid 1px"
                          : "#0E6252 solid 1px",
                      color: "#4BC8AB",
                    }}
                    onClick={() => setSingle("Batch")}
                    className="w-100 py-1 rounded-3"
                  >
                    <i class="fa-solid fa-layer-group"></i>{" "}
                    {translations[lang].Batch}
                  </button>
                </div>
                <div className="col-md-12">
                  <div className="mt-4">
                    <div
                      style={{
                        display: single === "Single" ? "inline" : "none",
                      }}
                      className=""
                    >
                      <input
                        style={{
                          backgroundColor: "#152228",
                          color: "#64F9D4",
                          border: "#0F6555 solid 1px",
                        }}
                        className="w-100 py-2 px-2 rounded-3 urlinp"
                        type="url"
                        name=""
                        id=""
                      />
                    </div>
                    <div
                      style={{
                        display: single === "Playlist" ? "inline" : "none",
                      }}
                      className=""
                    >
                      <input
                        style={{
                          backgroundColor: "#152228",
                          color: "#64F9D4",
                          border: "#0F6555 solid 1px",
                        }}
                        className="w-100 py-2 px-2 rounded-3 urlinp"
                        type="url"
                        name=""
                        id=""
                      />
                    </div>
                    <div
                      style={{
                        display: single === "Batch" ? "inline" : "none",
                      }}
                    >
                      <label style={{ color: "#76B1A3" }}>
                        {translations[lang].VideoURLs}{" "}
                        {batchUrls.length === 1 ? "" : batchUrls.length}
                      </label>

                      <div
                        style={{
                          height: batchUrls.length >= 2 && "100px",
                          overflowY: "scroll",                          
                          msOverflowStyle: "none",
                          transition: "all 4s ease",
                        }}
                        className={`${batchUrls.length > 1 ? "scrol" :"noscrol"}`}
                      >
                        {batchUrls.map((url, index) => (
                          <div
                            key={index}
                            className="d-flex align-items-center gap-2 mt-2"
                          >
                            <input
                              value={url}
                              onChange={(e) =>
                                handleUrlChange(index, e.target.value)
                              }
                              style={{
                                backgroundColor: "#152228",
                                color: "#64F9D4",
                                border: "#0F6555 solid 1px",
                              }}
                              className="w-100 py-2 px-2 rounded-3 urlinp"
                              type="url"
                            />
                            {index > 0 && (
                              <button
                                onClick={() => removeUrl(index)}
                                style={{
                                  backgroundColor: "#E02424",
                                  border: "none",
                                  color: "#fff",
                                  width: "48px",
                                  height: "48px",
                                }}
                                className="rounded-3 d-flex align-items-center justify-content-center"
                              >
                                <i className="fa-solid fa-trash"></i>
                              </button>
                            )}
                          </div>
                        ))}
                      </div>

                      <div className="row">
                        <div className="col-md-9 col-7">
                          <button
                            onClick={addAnotherUrl}
                            style={{
                              backgroundColor: "#131D24",
                              border: " #098F71 dashed 1px ",
                              color: "#66FFD9",
                            }}
                            className="mt-2 py-2 px-3 rounded-3"
                          >
                            <span>+</span> Add Another URL
                          </button>
                        </div>
                        <div className="col-md-3 col-5 text-end">
                          <button
                            type="button"
                            data-bs-toggle="modal"
                            data-bs-target="#example-modal"
                            style={{
                              backgroundColor: "#131D24",
                              border: " #098F71 dashed 1px ",
                              color: "#66FFD9",
                            }}
                            className="mt-2 py-2 px-3 rounded-3 Clearall"
                          >
                            {translations[lang].Clearall}
                          </button>
                          <div
                            className="modal fade"
                            id="example-modal"
                            tabindex="-1"
                            aria-hidden="true"
                          >
                            <div className="modal-dialog">
                              <div className="modal-content">
                                <div className="modal-header">
                                  <h5 className="modal-title">
                                    {translations[lang].ConfirmClearAll}
                                  </h5>
                                </div>
                                <div className="modal-body text-start">
                                  <p style={{ fontSize: "1.33rem" }}>
                                    {translations[lang].Areyousure}
                                  </p>
                                </div>
                                <div className="modal-footer">
                                  <button
                                    className="btn btn-success "
                                    data-bs-dismiss="modal"
                                  >
                                    {translations[lang].Cancel}
                                  </button>
                                  <button
                                    onClick={clearall}
                                    data-bs-dismiss={
                                      batchUrls.length > 1 ? "modal" : undefined
                                    }
                                    className={`btn btn-danger ${
                                      shake ? "shake-once" : ""
                                    }`}
                                  >
                                    {translations[lang].Confirm}{" "}
                                    {batchUrls.length === 1
                                      ? "0"
                                      : batchUrls.length}{" "}
                                    Links
                                  </button>
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                {videoAudio === "Video" && (
                  <>
                    <div className="col-md-6 mt-3">
                      <div className="">
                        <label style={{ color: "#76B1A3" }}>
                          {translations[lang].Quality}
                        </label>
                        <select
                          className="form-select rounded-3 mt-2"
                          style={{
                            backgroundColor: "#1B2A32",
                            color: "#64FCD7",
                            backgroundImage: `url("data:image/svg+xml,%3csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 16 16'%3e%3cpath fill='none' stroke='%2364F9D4' stroke-linecap='round' stroke-linejoin='round' stroke-width='2' d='m2 5 6 6 6-6'/%3e%3c/svg%3e")`,
                          }}
                          name=""
                          id=""
                        >
                          <option value="1080p">
                            1080p (Full HD) - 1920×1080
                          </option>
                          <option value="900p">900p - 1600×900</option>
                          <option value="720p">720p (HD) - 1280×720</option>
                          <option value="480p">480p (SD) - 854×480</option>
                          <option value="360p">360p - 640×360</option>
                          <option value="240p">240p - 426×240</option>
                        </select>
                      </div>
                    </div>
                    <div className="col-md-6 mt-3">
                      <div className="">
                        <label style={{ color: "#76B1A3" }}>
                          {translations[lang].Format}
                        </label>
                        <select
                          className="form-select rounded-3 mt-2"
                          style={{
                            backgroundColor: "#1B2A32",
                            color: "#64FCD7",
                            backgroundImage: `url("data:image/svg+xml,%3csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 16 16'%3e%3cpath fill='none' stroke='%2364F9D4' stroke-linecap='round' stroke-linejoin='round' stroke-width='2' d='m2 5 6 6 6-6'/%3e%3c/svg%3e")`,
                          }}
                          name=""
                          id=""
                        >
                          <option value="MP4">MP4</option>
                          <option value="WEBM">WEBM</option>
                          <option value="MKV">MKV</option>
                        </select>
                      </div>
                    </div>
                  </>
                )}
                {videoAudio === "Audio Only" && (
                  <>
                    <div className="col-md-12 mt-3">
                      <div className="">
                        <label style={{ color: "#76B1A3" }}>
                          {translations[lang].Format}
                        </label>
                        <select
                          className="form-select rounded-3 mt-2"
                          style={{
                            backgroundColor: "#1B2A32",
                            color: "#64FCD7",
                            backgroundImage: `url("data:image/svg+xml,%3csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 16 16'%3e%3cpath fill='none' stroke='%2364F9D4' stroke-linecap='round' stroke-linejoin='round' stroke-width='2' d='m2 5 6 6 6-6'/%3e%3c/svg%3e")`,
                          }}
                          name=""
                          id=""
                        >
                          <option value="MP3">MP3</option>
                          <option value="WEBM">WEBM</option>
                          <option value="MKV">MKV</option>  
                        </select>
                      </div>
                    </div>
                  </>
                )}
                <div className="col-md-12 mt-4">
                  <button
                    style={{
                      border: "none",
                      background:
                        "linear-gradient(90deg, #27b9b5 0%, #35d779 100%)",
                    }}
                    className="w-100 rounded-3 fw-bold p-3 QuantumFetch"
                  >
                    <i class="fa-solid fa-download"></i>{" "}
                    {translations[lang].QuantumFetch}
                  </button>
                </div>
              </div>
            </div>
            <div  className="col-md-12 d-none d-sm-inline mt-4">
              <div
                className="bg-white"
                style={{
                  display: "flex",
                  justifyContent: "center",
                  alignItems: "center",
                  height:"183.5px"
                }}
              >
                اعلان
              </div>
            </div>
            <div  className="col-md-12 mt-4 d-inline d-sm-none d-flex justify-content-center ">
              <div
                className="bg-white"
                style={{
                  display: "flex",
                  justifyContent: "center",
                  alignItems: "center",
                  height:"250px",
                  width:"300px"
                }}
              >
                اعلان
              </div>
            </div>
            <div className="col-md-12 mt-4 text-center align-items-stretch">
              <div className="myicons">
                <span
                  className="icons  rounded-5"
                  style={{
                    cursor: "pointer",
                    backgroundColor: "#FF0000",
                    borderRadius: "50%",
                    width: "44px",
                    height: "44px",
                    display: "inline-flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontSize: "1.2rem",
                  }}
                >
                  <i class="fa-brands  fa-youtube"></i>
                </span>
                <span
                  className="icons"
                  style={{
                    cursor: "pointer",
                    backgroundColor: "#E4405F",
                    borderRadius: "50%",
                    width: "44px",
                    height: "44px",
                    display: "inline-flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontSize: "1.2rem",
                  }}
                >
                  <i className="fa-brands fa-instagram"></i>
                </span>

                <span
                  className="icons"
                  style={{
                    cursor: "pointer",
                    backgroundColor: "#00F2EA",
                    borderRadius: "50%",
                    width: "44px",
                    height: "44px",
                    display: "inline-flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontSize: "1.2rem",
                  }}
                >
                  <i class="fa-brands  fa-tiktok"></i>
                </span>
                <span
                  className="icons"
                  style={{
                    cursor: "pointer",
                    backgroundColor: "#000000",
                    borderRadius: "50%",
                    width: "44px",
                    height: "44px",
                    display: "inline-flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontSize: "1.2rem",
                    color: "white",
                  }}
                >
                  <i class="fa-brands fa-x-twitter"></i>
                </span>
                <span
                  className="icons"
                  style={{
                    cursor: "pointer",
                    backgroundColor: "#1877F2",
                    borderRadius: "50%",
                    width: "44px",
                    height: "44px",
                    display: "inline-flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontSize: "1.2rem",
                  }}
                >
                  <i class="fa-brands fa-facebook-f"></i>
                </span>
                <span
                  className="icons"
                  style={{
                    cursor: "pointer",
                    backgroundColor: "#0088CC",
                    borderRadius: "50%",
                    width: "44px",
                    height: "44px",
                    display: "inline-flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontSize: "1.2rem",
                  }}
                >
                  <i class="fa-brands  fa-telegram"></i>
                </span>
                <span
                  className="icons"
                  style={{
                    cursor: "pointer",
                    backgroundColor: "#9146FF",
                    borderRadius: "50%",
                    width: "44px",
                    height: "44px",
                    display: "inline-flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontSize: "1.2rem",
                  }}
                >
                  <i class="fa-brands  fa-twitch"></i>
                </span>
                <span
                  className="icons"
                  style={{
                    cursor: "pointer",
                    backgroundColor: "#FFFC00",
                    borderRadius: "50%",
                    width: "44px",
                    height: "44px",
                    display: "inline-flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontSize: "1.2rem",
                  }}
                >
                  <i class="fa-brands fa-snapchat"></i>
                </span>
                <span
                  className="icons"
                  style={{
                    cursor: "pointer",
                    backgroundColor: "#E60023",
                    borderRadius: "50%",
                    width: "44px",
                    height: "44px",
                    display: "inline-flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontSize: "1.2rem",
                  }}
                >
                  <i class="fa-brands fa-pinterest-p"></i>
                </span>
                <span
                  className="icons"
                  style={{
                    cursor: "pointer",
                    backgroundColor: "#000000",
                    borderRadius: "50%",
                    width: "44px",
                    height: "44px",
                    display: "inline-flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontSize: "1.2rem",
                    color: "white",
                  }}
                >
                  <i class="fa-brands fa-threads"></i>
                </span>
                <span
                  className="icons"
                  style={{
                    cursor: "pointer",
                    backgroundColor: "#FF4500",
                    borderRadius: "50%",
                    width: "44px",
                    height: "44px",
                    display: "inline-flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontSize: "1.2rem",
                  }}
                >
                  <i class="fa-brands fa-reddit-alien"></i>
                </span>
              </div>
            </div>

            <div className="row mt-5">
              <div className="col-md-4 card-1 mt-3">
                <div
                  className="rounded-3 h-100 text-center p-5 platform-card"
                  style={{
                    display: "flex",
                    justifyContent: "center",
                    alignItems: "center",
                  }}
                >
                  <div className="">
                    <div
                      style={{
                        display: "inline-flex",
                        justifyContent: "center",
                        alignItems: "center",
                        padding: "12px",
                      }}
                      className="rounded-3 platform-card"
                    >
                      <i
                        class="fa-regular fa-clock"
                        style={{ color: "#0D6EFD", fontSize: "1.5rem" }}
                      ></i>
                    </div>
                    <h1 className="fs-6  mt-3" style={{ color: "#66FFD9" }}>
                      {translations[lang].Instantaneous}
                    </h1>
                    <p className=" " style={{ color: "#78B5A5" }}>
                      {translations[lang].Lightningfast} <br />
                      {translations[lang].downloads}
                    </p>
                  </div>
                </div>
              </div>
              <div className="col-md-4 card-1 mt-3">
                <div
                  className="rounded-3 h-100 text-center p-5 platform-card"
                  style={{
                    display: "flex",
                    justifyContent: "center",
                    alignItems: "center",
                  }}
                >
                  <div className="">
                    <div
                      style={{
                        display: "inline-flex",
                        justifyContent: "center",
                        alignItems: "center",
                        padding: "12px",
                      }}
                      className="rounded-3 platform-card"
                    >
                      <i
                        class="fa-solid fa-layer-group"
                        style={{ color: "#0D6EFD", fontSize: "1.5rem" }}
                      ></i>
                    </div>
                    <h1 className="fs-6  mt-3" style={{ color: "#66FFD9" }}>
                      {translations[lang].MultipleFormats}
                    </h1>
                    <p className=" " style={{ color: "#78B5A5" }}>
                      {translations[lang].MP4MP3WEBM}
                      {translations[lang].more}
                    </p>
                  </div>
                </div>
              </div>
              <div className="col-md-4 card-1 mt-3">
                <div
                  className="rounded-3 h-100 text-center p-5 platform-card platform-card "
                  style={{
                    display: "flex",
                    justifyContent: "center",
                    alignItems: "center",
                  }}
                >
                  <div className="">
                    <div
                      style={{
                        display: "inline-flex",
                        justifyContent: "center",
                        alignItems: "center",
                        padding: "12px",
                      }}
                      className="rounded-3 platform-card"
                    >
                      <i
                        class="fa-solid fa-shield-halved"
                        style={{ color: "#0D6EFD", fontSize: "1.5rem" }}
                      ></i>
                    </div>
                    <h1 className="fs-6  mt-3" style={{ color: "#66FFD9" }}>
                      {translations[lang].SafeSecure}
                    </h1>
                    <p className=" " style={{ color: "#78B5A5" }}>
                      {translations[lang].Nomalware} <br />
                      {translations[lang].guaranteed}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
          {/* Ad */}
          <div style={{width:"300px",height:"600px"}} className="col-md   d-none d-sm-inline">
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
        </div>
      </div>
    </>
  );
}
