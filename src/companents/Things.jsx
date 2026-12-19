import {useEffect,useState} from "react"
import {getCategories,getPosts} from "../api/api"
import PostCard from "./PostCard"
function Things({qidiruv}){
  const [postlar,setPostlar]=useState([])
  const [kategoriyalar,setKategoriyalar]=useState([])
  const [tanlangan,setTanlangan]=useState("all")
  const [sahifa,setSahifa]=useState(1)
  const [jamiSahifa,setJamiSahifa]=useState(1)
  const [yuklanmoqda,setYuklanmoqda]=useState(true)
  useEffect(()=>{
    getCategories()
      .then((data)=>setKategoriyalar(data))
      .catch(()=>setKategoriyalar([]))
  },[])
  useEffect(()=>{
    setSahifa(1)
  },[qidiruv,tanlangan])
  useEffect(()=>{
    setYuklanmoqda(true)
    getPosts({search:qidiruv,category:tanlangan,page:sahifa,limit:9})
      .then((data)=>{
        setPostlar(data.posts||[])
        setJamiSahifa(data.pages||1)
      })
      .catch(()=>setPostlar([]))
      .finally(()=>setYuklanmoqda(false))
  },[qidiruv,tanlangan,sahifa])
  const tablar=["all",...kategoriyalar.map((k)=>k.name)]
  return(
    <section className="things-section">
      <div className="things-container">
        <div className="category-tabs-wrapper">
          <div className="category-tabs">
            {tablar.map((nom)=>(
              <button
                key={nom}
                className={`category-tab ${tanlangan===nom?"active":""}`}
                onClick={()=>setTanlangan(nom)}
              >
                {nom==="all"?"All":nom}
              </button>
            ))}
          </div>
        </div>
        {yuklanmoqda?(
          <p className="status-text">Yuklanmoqda...</p>
        ):postlar.length===0?(
          <p className="status-text">Postlar topilmadi</p>
        ):(
          <>
            <div className="posts-grid">
              {postlar.map((post)=>(
                <PostCard key={post.id} post={post}/>
              ))}
            </div>
            {jamiSahifa>1&&(
              <div className="pagination">
                <button
                  className="page-btn"
                  disabled={sahifa===1}
                  onClick={()=>setSahifa(sahifa-1)}
                >
                  Oldingi
                </button>
                {Array.from({length:jamiSahifa},(_,i)=>i+1).map((num)=>(
                  <button
                    key={num}
                    className={`page-btn ${sahifa===num?"active":""}`}
                    onClick={()=>setSahifa(num)}
                  >
                    {num}
                  </button>
                ))}
                <button
                  className="page-btn"
                  disabled={sahifa===jamiSahifa}
                  onClick={()=>setSahifa(sahifa+1)}
                >
                  Keyingi
                </button>
              </div>
            )}
          </>
        )}
      </div>
    </section>
  )
}
export default Things
