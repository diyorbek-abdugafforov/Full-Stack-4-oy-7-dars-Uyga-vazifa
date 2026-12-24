import {useEffect,useRef,useState} from "react"
import {deletePost,getCategories,getPostById,getStats,updatePost} from "../../api/api"
import statPosts from "../../assets/Imags/stat-posts.svg"
import statCategories from "../../assets/Imags/stat-categories.svg"
import statViews from "../../assets/Imags/stat-views.svg"
import statUsers from "../../assets/Imags/stat-users.svg"

function Dashboard(){
  const [posts,setPosts]=useState([])
  const [categories,setCategories]=useState([])
  const [stats,setStats]=useState({totalPosts:0,published:0,totalViews:0,categoriesCount:0})
  const [editingPost,setEditingPost]=useState(null)
  const [editImage,setEditImage]=useState("")
  const [loading,setLoading]=useState(true)
  const editFormRef=useRef(null)

  useEffect(()=>{
    document.body.style.overflow=editingPost?"hidden":""
    return ()=>{
      document.body.style.overflow=""
    }
  },[editingPost])

  useEffect(()=>{
    Promise.all([getStats(),getCategories()])
      .then(([statsData,catData])=>{
        setPosts(statsData.recentPosts||[])
        setCategories(Array.isArray(catData)?catData:[])
        setStats({
          totalPosts:statsData.totalPosts||0,
          published:statsData.published||0,
          totalViews:statsData.totalViews||0,
          categoriesCount:Array.isArray(catData)?catData.length:0
        })
      })
      .catch(()=>{})
      .finally(()=>setLoading(false))
  },[])

  async function handleDelete(id){
    try{
      await deletePost(id)
      setPosts(posts.filter((item)=>item.id!==id))
      setStats((prev)=>({...prev,totalPosts:Math.max(0,prev.totalPosts-1)}))
    }catch(err){
      alert(err.message)
    }
  }

  async function handleEditOpen(post){
    try{
      const full=await getPostById(post.id)
      const postDetail=full.post||full
      setEditingPost({...post,...postDetail})
      setEditImage(postDetail.image||"")
    }catch{
      setEditingPost(post)
      setEditImage(post.image||"")
    }
  }

  function handleEditImageChange(e){
    const file=e.target.files[0]
    if(file){
      const reader=new FileReader()
      reader.onload=()=>setEditImage(reader.result)
      reader.readAsDataURL(file)
    }
  }

  async function handleEditSubmit(e){
    e.preventDefault()
    const formData=new FormData(editFormRef.current)
    const yangiData={
      title:formData.get("title"),
      category:formData.get("category"),
      status:formData.get("status"),
      image:editImage
    }
    try{
      const updated=await updatePost(editingPost.id,yangiData)
      setPosts(posts.map((item)=>(
        item.id===editingPost.id?{...item,...yangiData,...updated}:item
      )))
      setEditingPost(null)
    }catch(err){
      alert(err.message)
    }
  }

  return(
    <div className="admin-container">
      <div className="admin-header">
        <h1>Dashboard</h1>
        <p>Welcome back! Here&apos;s an overview of your blog.</p>
      </div>

      <div className="stats-grid">
        <div className="stat-card">
          <div className="stat-top">
            <div className="stat-icon blue">
              <img src={statPosts} alt=""/>
            </div>
            <span className="stat-change">+12%</span>
          </div>
          <h3>{stats.totalPosts}</h3>
          <p>Total Posts</p>
        </div>

        <div className="stat-card">
          <div className="stat-top">
            <div className="stat-icon purple">
              <img src={statCategories} alt=""/>
            </div>
            <span className="stat-change">+2</span>
          </div>
          <h3>{stats.categoriesCount}</h3>
          <p>Categories</p>
        </div>

        <div className="stat-card">
          <div className="stat-top">
            <div className="stat-icon green">
              <img src={statViews} alt=""/>
            </div>
            <span className="stat-change">+23%</span>
          </div>
          <h3>{stats.totalViews}</h3>
          <p>Total Views</p>
        </div>

        <div className="stat-card">
          <div className="stat-top">
            <div className="stat-icon blue">
              <img src={statUsers} alt=""/>
            </div>
            <span className="stat-change">+8%</span>
          </div>
          <h3>{stats.published}</h3>
          <p>Published</p>
        </div>
      </div>

      <div className="recent-card">
        <div className="recent-header">
          <h2>Recent Posts</h2>
          <p>Manage and monitor your latest content</p>
        </div>

        <div className="table-wrap">
          {loading?(
            <p className="status-text">Yuklanmoqda...</p>
          ):(
            <table className="posts-table">
              <thead>
                <tr>
                  <th>Title</th>
                  <th>Category</th>
                  <th>Date</th>
                  <th>Status</th>
                  <th className="text-right">Actions</th>
                </tr>
              </thead>
              <tbody>
                {posts.map((post)=>(
                  <tr key={post.id}>
                    <td className="post-title-cell">{post.title}</td>
                    <td>
                      <span className="badge-category">{post.category}</span>
                    </td>
                    <td className="post-date-cell">{post.createdAt?post.createdAt.slice(0,10):""}</td>
                    <td>
                      <span className={post.status==="Published"?"badge-status published":"badge-status draft"}>
                        {post.status}
                      </span>
                    </td>
                    <td className="actions-cell">
                      <button type="button" className="btn-edit" onClick={()=>handleEditOpen(post)}>Edit</button>
                      <button type="button" className="btn-delete" onClick={()=>handleDelete(post.id)}>Delete</button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      </div>

      {editingPost&&(
        <div className="modal-overlay" onClick={()=>setEditingPost(null)}>
          <div className="modal-box" onClick={(e)=>e.stopPropagation()}>
            <div className="modal-header">
              <h2>Edit Post</h2>
              <button type="button" className="modal-close" onClick={()=>setEditingPost(null)}>×</button>
            </div>
            <form ref={editFormRef} onSubmit={handleEditSubmit} className="modal-form">
              <div className="form-group">
                <label htmlFor="edit-title">Title</label>
                <input id="edit-title" name="title" type="text" defaultValue={editingPost.title} required/>
              </div>
              <div className="form-group">
                <label htmlFor="edit-category">Category</label>
                <select id="edit-category" name="category" defaultValue={editingPost.category}>
                  {categories.map((cat)=>(
                    <option key={cat.name} value={cat.name}>{cat.name}</option>
                  ))}
                </select>
              </div>
              <div className="form-group">
                <label htmlFor="edit-status">Status</label>
                <select id="edit-status" name="status" defaultValue={editingPost.status}>
                  <option value="Published">Published</option>
                  <option value="Draft">Draft</option>
                </select>
              </div>
              <div className="form-group">
                <label htmlFor="edit-image">Image</label>
                <label htmlFor="edit-image" className="upload-box">
                  {editImage?(
                    <img src={editImage} alt="Preview" className="upload-preview"/>
                  ):(
                    <span className="upload-hint">Click to upload image</span>
                  )}
                  <input id="edit-image" name="image" type="file" accept="image/png,image/jpeg,image/webp" hidden onChange={handleEditImageChange}/>
                </label>
                <span className="upload-hint">Yangi rasm tanlash uchun rasm ustiga bosing</span>
              </div>
              <div className="modal-actions">
                <button type="button" className="btn-cancel" onClick={()=>setEditingPost(null)}>Cancel</button>
                <button type="submit" className="btn-publish">Save Changes</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  )
}

export default Dashboard
