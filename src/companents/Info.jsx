import {Link} from "react-router-dom"
import {formatSana} from "../api/api"
function Info({post}){
  const bolimlar=(post.content||"").split("\n\n")
  return(
    <section className="post-info-section">
      <div className="post-info-container">
        <Link to="/posts" className="back-to-posts"><span>←</span> Back to Posts</Link>
        <span className="info-badge">{post.category}</span>
        <h1 className="info-title">{post.title}</h1>
        <div className="info-meta">
          <div className="info-meta-item">
            <span>👤</span>
            <span>{post.author||"Admin"}</span>
          </div>
          <div className="info-meta-item">
            <span>📅</span>
            <span>{formatSana(post.createdAt)}</span>
          </div>
        </div>
        <div className="info-image">
          <img src={post.image} alt={post.title}/>
        </div>
        <div className="info-content">
          {bolimlar.map((blok,i)=>{
            if(blok.startsWith("## ")){
              const qatorlar=blok.split("\n")
              const sarlavha=qatorlar[0].replace("## ","")
              const matn=qatorlar.slice(1).join(" ")
              return(
                <div key={i}>
                  <h2>{sarlavha}</h2>
                  {matn&&<p>{matn}</p>}
                </div>
              )
            }
            return <p key={i}>{blok}</p>
          })}
        </div>
      </div>
    </section>
  )
}
export default Info
