import {useRef,useState} from "react"
import statPosts from "../../assets/Imags/stat-posts.svg"
import statCategories from "../../assets/Imags/stat-categories.svg"
import statViews from "../../assets/Imags/stat-views.svg"
import statUsers from "../../assets/Imags/stat-users.svg"

const boshlangichPostlar=[
  {id:1,title:"The Future of Web Development",category:"Technology",date:"2025-11-20",status:"Published"},
  {id:2,title:"Mastering Productivity",category:"Productivity",date:"2025-11-18",status:"Published"},
  {id:3,title:"Design Principles That Matter",category:"Design",date:"2025-11-15",status:"Draft"},
  {id:4,title:"Building Scalable Applications",category:"Technology",date:"2025-11-12",status:"Published"}
]

function Dashboard(){
  const [posts,setPosts]=useState(boshlangichPostlar)
  const [editingPost,setEditingPost]=useState(null)
  const editFormRef=useRef(null)

  function handleDelete(id){
    setPosts(posts.filter((item)=>item.id!==id))
  }

  function handleEditSubmit(e){
    e.preventDefault()
    const formData=new FormData(editFormRef.current)
    const yangiTitle=formData.get("title")
    const yangiCategory=formData.get("category")
    const yangiStatus=formData.get("status")

    setPosts(posts.map((item)=>(
      item.id===editingPost.id
        ?{...item,title:yangiTitle,category:yangiCategory,status:yangiStatus}
        :item
    )))
    setEditingPost(null)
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
          <h3>24</h3>
          <p>Total Posts</p>
        </div>

        <div className="stat-card">
          <div className="stat-top">
            <div className="stat-icon purple">
              <img src={statCategories} alt=""/>
            </div>
            <span className="stat-change">+2</span>
          </div>
          <h3>6</h3>
          <p>Categories</p>
        </div>

        <div className="stat-card">
          <div className="stat-top">
            <div className="stat-icon green">
              <img src={statViews} alt=""/>
            </div>
            <span className="stat-change">+23%</span>
          </div>
          <h3>12.5K</h3>
          <p>Total Views</p>
        </div>

        <div className="stat-card">
          <div className="stat-top">
            <div className="stat-icon blue">
              <img src={statUsers} alt=""/>
            </div>
            <span className="stat-change">+8%</span>
          </div>
          <h3>1.2K</h3>
          <p>Active Users</p>
        </div>
      </div>

      <div className="recent-card">
        <div className="recent-header">
          <h2>Recent Posts</h2>
          <p>Manage and monitor your latest content</p>
        </div>

        <div className="table-wrap">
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
                  <td className="post-date-cell">{post.date}</td>
                  <td>
                    <span className={post.status==="Published"?"badge-status published":"badge-status draft"}>
                      {post.status}
                    </span>
                  </td>
                  <td className="actions-cell">
                    <button type="button" className="btn-edit" onClick={()=>setEditingPost(post)}>Edit</button>
                    <button type="button" className="btn-delete" onClick={()=>handleDelete(post.id)}>Delete</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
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
                  <option value="Technology">Technology</option>
                  <option value="Productivity">Productivity</option>
                  <option value="Design">Design</option>
                  <option value="Lifestyle">Lifestyle</option>
                </select>
              </div>
              <div className="form-group">
                <label htmlFor="edit-status">Status</label>
                <select id="edit-status" name="status" defaultValue={editingPost.status}>
                  <option value="Published">Published</option>
                  <option value="Draft">Draft</option>
                </select>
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
