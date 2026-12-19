import logotip from "../assets/Imags/SVG.svg"
import {Link} from "react-router-dom"
function Navbar(){
  return(
    <>
      <div className="navbar">
        <div className="logo">
          <img src={logotip} alt="rasm bor"/>
          <h2>Blogify</h2>
        </div>
        <div className="nav">
          <ul>
            <li><Link to={"/"}>Home</Link></li>
            <li><Link to={"/posts"}>Posts</Link></li>
            <li><Link to={"/auth"}>Login</Link></li>
          </ul>
        </div>
      </div>
    </>
  )
}
export default Navbar
