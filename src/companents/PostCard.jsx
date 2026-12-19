import {Link} from "react-router-dom"
import {formatSana} from "../api/api"
function PostCard({post}){
  return(
    <article className="post-card">
      <div className="post-image">
        <img src={post.image} alt={post.title}/>
        <span className="post-badge">{post.category}</span>
      </div>
      <div className="post-body">
        <div className="post-date">
          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <rect x="3" y="4" width="18" height="18" rx="2" ry="2"/>
            <line x1="16" y1="2" x2="16" y2="6"/>
            <line x1="8" y1="2" x2="8" y2="6"/>
            <line x1="3" y1="10" x2="21" y2="10"/>
          </svg>
          <span>{formatSana(post.createdAt)}</span>
        </div>
        <h3>{post.title}</h3>
        <p>{post.excerpt}</p>
        <Link to={`/posts/${post.id}`} className="read-more">Read more <span>→</span></Link>
      </div>
    </article>
  )
}
export default PostCard
