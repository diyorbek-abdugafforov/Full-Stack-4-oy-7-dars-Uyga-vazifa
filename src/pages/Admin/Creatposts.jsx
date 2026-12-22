import {useRef,useState} from "react"
import {useNavigate} from "react-router-dom"
import chevronDown from "../../assets/Imags/chevron-down.svg"

function Creatposts(){
  const formRef=useRef(null)
  const [preview,setPreview]=useState("")
  const [postData,setPostData]=useState(null)
  const navigate=useNavigate()

  function handleImageChange(e){
    const file=e.target.files[0]
    if(file){
      setPreview(URL.createObjectURL(file))
    }
  }

  function handleSubmit(e){
    e.preventDefault()
    const formData=new FormData(formRef.current)
    const malumot={
      title:formData.get("title"),
      content:formData.get("content"),
      category:formData.get("category"),
      image:formData.get("image")
    }
    setPostData(malumot)
    console.log(malumot)
    formRef.current.reset()
    setPreview("")
  }

  return(
    <div className="create-container">
      <div className="admin-header">
        <h1>Create New Post</h1>
        <p>Fill in the details to create a new blog post</p>
      </div>

      <form ref={formRef} onSubmit={handleSubmit} className="create-form">
        <div className="create-left">
          <div className="form-card">
            <div className="form-group">
              <label htmlFor="title">Post Title</label>
              <input id="title" name="title" type="text" placeholder="Enter post title..." required/>
            </div>

            <div className="form-group">
              <label htmlFor="content">Content</label>
              <textarea id="content" name="content" placeholder="Write your post content here..." required/>
            </div>
          </div>
        </div>

        <div className="create-right">
          <div className="form-card">
            <h3 className="card-heading">Post Settings</h3>
            <div className="form-group">
              <label htmlFor="category">Category</label>
              <div className="select-wrap">
                <select id="category" name="category" defaultValue="" required>
                  <option value="" disabled>Select category</option>
                  <option value="Technology">Technology</option>
                  <option value="Productivity">Productivity</option>
                  <option value="Design">Design</option>
                  <option value="Lifestyle">Lifestyle</option>
                </select>
                <img src={chevronDown} alt="" className="select-icon"/>
              </div>
            </div>
          </div>

          <div className="form-card">
            <h3 className="card-heading">Featured Image</h3>
            <label htmlFor="image" className="upload-box">
              {preview?(
                <img src={preview} alt="Preview" className="upload-preview"/>
              ):(
                <div className="upload-inner">
                  <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="#6b7280" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/>
                    <polyline points="17 8 12 3 7 8"/>
                    <line x1="12" y1="3" x2="12" y2="15"/>
                  </svg>
                  <p className="upload-text">Click to upload or drag and drop</p>
                  <span className="upload-hint">PNG, JPG or WEBP</span>
                </div>
              )}
              <input id="image" name="image" type="file" accept="image/png,image/jpeg,image/webp" hidden onChange={handleImageChange}/>
            </label>
          </div>

          <div className="create-actions">
            <button type="submit" className="btn-publish">Publish Post</button>
            <button type="button" className="btn-cancel" onClick={()=>navigate("/admin")}>Cancel</button>
          </div>

          {postData&&(
            <p className="form-success">Post yuborildi: {postData.title}</p>
          )}
        </div>
      </form>
    </div>
  )
}

export default Creatposts
