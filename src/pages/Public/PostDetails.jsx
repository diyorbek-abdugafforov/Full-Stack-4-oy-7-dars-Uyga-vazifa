import {useEffect,useState} from "react"
import {Link,useParams} from "react-router-dom"
import {getPostById} from "../../api/api"
import Info from "../../companents/Info"
import RelaThings from "../../companents/RelaThings"
function PostDetails(){
  const {id}=useParams()
  const [post,setPost]=useState(null)
  const [related,setRelated]=useState([])
  const [yuklanmoqda,setYuklanmoqda]=useState(true)
  const [xato,setXato]=useState(false)
  useEffect(()=>{
    window.scrollTo(0,0)
    setYuklanmoqda(true)
    setXato(false)
    getPostById(id)
      .then((data)=>{
        setPost(data.post)
        setRelated(data.related||[])
      })
      .catch(()=>setXato(true))
      .finally(()=>setYuklanmoqda(false))
  },[id])
  if(yuklanmoqda){
    return(
      <section className="post-info-section">
        <div className="post-info-container">
          <p className="status-text">Yuklanmoqda...</p>
        </div>
      </section>
    )
  }
  if(xato||!post){
    return(
      <section className="post-info-section">
        <div className="post-info-container">
          <Link to="/posts" className="back-to-posts"><span>←</span> Back to Posts</Link>
          <p className="status-text">Post topilmadi</p>
        </div>
      </section>
    )
  }
  return(
    <>
      <Info post={post}/>
      <RelaThings related={related}/>
    </>
  )
}
export default PostDetails
