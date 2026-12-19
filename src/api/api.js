const BASE_URL="https://blogify-oquvchi.vercel.app/api"

export async function getPosts(params={}){
  const query=new URLSearchParams()
  if(params.search){
    query.set("search",params.search)
  }
  if(params.category&&params.category!=="all"){
    query.set("category",params.category)
  }
  if(params.page){
    query.set("page",params.page)
  }
  if(params.limit){
    query.set("limit",params.limit)
  }
  const url=`${BASE_URL}/posts${query.toString()?`?${query.toString()}`:""}`
  const res=await fetch(url)
  if(!res.ok){
    throw new Error("Postlarni yuklashda xatolik")
  }
  return res.json()
}

export async function getPostById(id){
  const res=await fetch(`${BASE_URL}/posts/${id}`)
  if(!res.ok){
    throw new Error("Post topilmadi")
  }
  return res.json()
}

export async function getCategories(){
  const res=await fetch(`${BASE_URL}/categories`)
  if(!res.ok){
    throw new Error("Kategoriyalarni yuklashda xatolik")
  }
  return res.json()
}

export function formatSana(sana){
  if(!sana)return ""
  return new Date(sana).toLocaleDateString("en-US",{
    month:"short",
    day:"numeric",
    year:"numeric"
  })
}
