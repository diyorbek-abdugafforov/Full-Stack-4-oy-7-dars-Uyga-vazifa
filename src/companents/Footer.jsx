import {Link} from "react-router-dom"
import logotip from "../assets/Imags/SVG.svg"
import twitterRasm from "../assets/Imags/twitter.png"
import githubRasm from "../assets/Imags/git.png"
import linkedinRasm from "../assets/Imags/in.png"
function Footer(){
  return(
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-top">
          <div className="footer-brand">
            <div className="footer-logo">
              <img src={logotip} alt="Blogify logo"/>
              <h2>Blogify</h2>
            </div>
            <p className="footer-desc">Create, read, and inspire. Discover amazing stories written by talented creators from around the world.</p>
          </div>
          <div className="footer-links">
            <h3>Quick Links</h3>
            <ul>
              <li><Link to="/">Home</Link></li>
              <li><Link to="/posts">Posts</Link></li>
              <li><Link to="/auth">Login</Link></li>
            </ul>
          </div>
          <div className="footer-connect">
            <h3>Connect</h3>
            <div className="social-icons">
              <a href="https://twitter.com" target="_blank" rel="noreferrer">
                <img src={twitterRasm} alt="Twitter"/>
              </a>
              <a href="https://github.com" target="_blank" rel="noreferrer">
                <img src={githubRasm} alt="GitHub"/>
              </a>
              <a href="https://linkedin.com" target="_blank" rel="noreferrer">
                <img src={linkedinRasm} alt="LinkedIn"/>
              </a>
            </div>
          </div>
        </div>
        <div className="footer-bottom">
          <p>© 2025 Blogify. All rights reserved.</p>
        </div>
      </div>
    </footer>
  )
}
export default Footer