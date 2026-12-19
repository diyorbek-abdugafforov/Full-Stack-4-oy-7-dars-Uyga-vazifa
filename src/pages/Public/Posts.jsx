import {useState} from "react"
import PostsHero from "../../companents/PostsHero"
import Things from "../../companents/Things"
function Posts(){
  const [qidiruv,setQidiruv]=useState("")
  return(
    <>
      <PostsHero qidiruv={qidiruv} setQidiruv={setQidiruv}/>
      <Things qidiruv={qidiruv}/>
    </>
  )
}
export default Posts
