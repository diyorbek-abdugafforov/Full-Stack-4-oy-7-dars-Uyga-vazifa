import {useEffect,useState} from "react"
import {Link} from "react-router-dom"
import {getPosts} from "../api/api"
import PostCard from "./PostCard"
function LatestPosts(){
  const [postlar,setPostlar]=useState([])
  const [yuklanmoqda,setYuklanmoqda]=useState(true)
  useEffect(()=>{
    getPosts({limit:3})
      .then((data)=>setPostlar(data.posts||[]))
      .catch(()=>setPostlar([]))
      .finally(()=>setYuklanmoqda(false))
  },[])
  return(
    <section className="latest-posts">
      <div className="latest-container">
        <div className="latest-header">
          <div>
            <h2>Latest Posts</h2>
            <p>Check out our most recent articles</p>
          </div>
          <Link to="/posts" className="view-all-btn">View All <span>→</span></Link>
        </div>
        {yuklanmoqda?(
          <p className="status-text">Yuklanmoqda...</p>
        ):(
          <div className="posts-grid">
            {postlar.map((post)=>(
              <PostCard key={post.id} post={post}/>
            ))}
          </div>
        )}
      </div>
    </section>
  )
}
export default LatestPosts
