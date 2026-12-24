import {Navigate,NavLink,Outlet,useNavigate} from "react-router-dom"
import logotip from "../assets/Imags/SVG.svg"
import dashIcon from "../assets/Imags/dash.svg"
import dashActiveIcon from "../assets/Imags/dash-active.svg"
import postsIcon from "../assets/Imags/posts-nav.svg"
import createIcon from "../assets/Imags/create-nav.svg"
import createActiveIcon from "../assets/Imags/create-active.svg"
import logoutIcon from "../assets/Imags/logout.svg"

function AdminLayout(){
  const navigate=useNavigate()
  const token=localStorage.getItem("token")

  if(!token){
    return <Navigate to="/auth" replace/>
  }

  function handleLogout(){
    localStorage.removeItem("token")
    navigate("/auth")
  }

  return(
    <div className="admin-layout">
      <aside className="admin-sidebar">
        <div className="admin-sidebar-top">
          <div className="admin-brand">
            <img src={logotip} alt="Blogify"/>
            <span>Blogify</span>
          </div>
          <p className="admin-subtitle">Admin Panel</p>
        </div>

        <nav className="admin-nav">
          <NavLink to="/admin" end className={({isActive})=>isActive?"admin-link active":"admin-link"}>
            {({isActive})=>(
              <>
                <img src={isActive?dashActiveIcon:dashIcon} alt=""/>
                <span>Dashboard</span>
              </>
            )}
          </NavLink>
          <NavLink to="/admin/posts" className={({isActive})=>isActive?"admin-link active":"admin-link"}>
            <img src={postsIcon} alt=""/>
            <span>Posts</span>
          </NavLink>
          <NavLink to="/admin/creat" className={({isActive})=>isActive?"admin-link active":"admin-link"}>
            {({isActive})=>(
              <>
                <img src={isActive?createActiveIcon:createIcon} alt=""/>
                <span>Create Post</span>
              </>
            )}
          </NavLink>
        </nav>

        <div className="admin-sidebar-bottom">
          <button type="button" className="admin-logout" onClick={handleLogout}>
            <img src={logoutIcon} alt=""/>
            <span>Logout</span>
          </button>
        </div>
      </aside>

      <main className="admin-main">
        <Outlet/>
      </main>
    </div>
  )
}

export default AdminLayout
