import {createBrowserRouter,RouterProvider} from "react-router-dom"
import AdminLayout from "./layouts/AdminLayout"
import AuthLayout from "./layouts/AuthLayout"
import PublicLayout from "./layouts/PublicLayout"
import Creatposts from "./pages/Admin/Creatposts"
import AdminPosts from "./pages/Admin/AdminPosts"
import Dashboard from "./pages/Admin/Dashboard"
import Login from "./pages/Auth/Login"
import Home from "./pages/Public/Home"
import PostDetails from "./pages/Public/PostDetails"
import Posts from "./pages/Public/Posts"
const yonalishlar=createBrowserRouter([
  {
    path:"/",
    element:<PublicLayout/>,
    children:[
      {
        index:true,
        element:<Home/>
      },
      {
        path:"posts",
        element:<Posts/>
      },
      {
        path:"posts/:id",
        element:<PostDetails/>
      }
    ]
  },
  {
    path:"/auth",
    element:<AuthLayout/>,
    children:[
      {
        index:true,
        element:<Login/>
      }
    ]
  },
  {
    path:"/admin",
    element:<AdminLayout/>,
    children:[
      {
        index:true,
        element:<Dashboard/>
      },
      {
        path:"posts",
        element:<AdminPosts/>
      },
      {
        path:"creat",
        element:<Creatposts/>
      }
    ]
  }
])
function App(){
  return <RouterProvider router={yonalishlar}/>
}
export default App
