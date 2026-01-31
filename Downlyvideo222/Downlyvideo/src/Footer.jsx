import { Link } from "react-router-dom"
import { useContext } from "react"
import { LangContext } from "./DownlyContext"
import "./styles/About.css"
export default function Footer(){
const { lang, translations } = useContext(LangContext);
return(
    <>
     {/* FOOTER */}
      <footer style={{marginTop:"-0.8rem"}}>
        <div className="container">
          <div className="row justify-content-center ">
            <div className="col-md-4">
              <h6>{translations[lang].brandTitle}</h6>
              <p>{translations[lang].brandDesc2}</p>
            </div>
            <div className="col-md-2 col-6">
              <h6>{translations[lang].linksTitle}</h6>              
              <Link to="/">{translations[lang].linkHome}</Link>
              <Link to="/About">{translations[lang].linkAbout}</Link>
              <Link to="/Contact">{translations[lang].linkContact}</Link>
              <Link to="/Features">{translations[lang].Features}</Link>
            </div>
            <div className="col-md-3 col-6">
              <h6>{translations[lang].legalTitle}</h6>
              <a href="#">{translations[lang].privacy}</a>
              <a href="#">{translations[lang].terms}</a>
              <a href="#">{translations[lang].cookie}</a>
            </div>
            <div className="col-md-3">
              <h6>{translations[lang].stayUpdated}</h6>
              <input
                type="email"
                className="form-control mb-2"
              />
              <button className="btn btn-success w-100">{translations[lang].submit}</button>
            </div>
          </div>
          <hr />
          <div className="text-center opacity-75">{translations[lang].DownlyvideoAllrightsreserved}</div>
        </div>
      </footer>
    </>
)    
}