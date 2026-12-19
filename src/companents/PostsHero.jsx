function PostsHero({qidiruv,setQidiruv}){
  return(
    <section className="posts-hero">
      <div className="posts-hero-container">
        <h1>Explore Our Posts</h1>
        <p>Discover amazing content from talented writers across various topics</p>
        <div className="posts-search-box">
          <span>🔍</span>
          <input
            type="text"
            placeholder="Search posts..."
            value={qidiruv}
            onChange={(e)=>setQidiruv(e.target.value)}
          />
        </div>
      </div>
    </section>
  )
}
export default PostsHero
