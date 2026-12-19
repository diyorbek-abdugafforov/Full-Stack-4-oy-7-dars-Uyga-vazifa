import PostCard from "./PostCard"
function RelaThing({related=[]}){
  if(related.length===0){
    return null
  }
  return(
    <section className="related-posts-section">
      <div className="related-posts-container">
        <h2 className="related-posts-title">Related Posts</h2>
        <div className="related-posts-grid">
          {related.map((post)=>(
            <PostCard key={post.id} post={post}/>
          ))}
        </div>
      </div>
    </section>
  )
}
export default RelaThing
