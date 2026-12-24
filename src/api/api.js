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

export async function loginUser(login,password){
  console.log("POST /auth/login",{login})
  const res=await fetch(`${BASE_URL}/auth/login`,{
    method:"POST",
    headers:{
      "Content-Type":"application/json"
    },
    body:JSON.stringify({login,password})
  })
  const data=await res.json()
  console.log("POST /auth/login javob:",res.status,data)
  if(!res.ok){
    throw new Error(data.message||"Login yoki parol noto'g'ri")
  }
  return data
}

export async function getStats(){
  console.log("GET /stats")
  const token=localStorage.getItem("token")
  const res=await fetch(`${BASE_URL}/stats`,{
    headers:{
      Authorization:`Bearer ${token}`
    }
  })
  const data=await res.json()
  console.log("GET /stats javob:",res.status,data)
  if(!res.ok){
    throw new Error(data.message||"Statistikani yuklashda xatolik")
  }
  return data
}

export async function createPost(post){
  console.log("POST /posts",post)
  const token=localStorage.getItem("token")
  const res=await fetch(`${BASE_URL}/posts`,{
    method:"POST",
    headers:{
      "Content-Type":"application/json",
      Authorization:`Bearer ${token}`
    },
    body:JSON.stringify(post)
  })
  const data=await res.json()
  console.log("POST /posts javob:",res.status,data)
  if(!res.ok){
    throw new Error(data.message||"Post yaratishda xatolik")
  }
  return data
}

export async function updatePost(id,post){
  console.log(`PUT /posts/${id}`,post)
  const token=localStorage.getItem("token")
  const res=await fetch(`${BASE_URL}/posts/${id}`,{
    method:"PUT",
    headers:{
      "Content-Type":"application/json",
      Authorization:`Bearer ${token}`
    },
    body:JSON.stringify(post)
  })
  const data=await res.json()
  console.log(`PUT /posts/${id} javob:`,res.status,data)
  if(!res.ok){
    throw new Error(data.message||"Postni tahrirlashda xatolik")
  }
  return data
}

export async function deletePost(id){
  console.log(`DELETE /posts/${id}`)
  const token=localStorage.getItem("token")
  const res=await fetch(`${BASE_URL}/posts/${id}`,{
    method:"DELETE",
    headers:{
      Authorization:`Bearer ${token}`
    }
  })
  const data=await res.json()
  console.log(`DELETE /posts/${id} javob:`,res.status,data)
  if(!res.ok){
    throw new Error(data.message||"Postni o'chirishda xatolik")
  }
  return data
}

export function formatSana(sana){
  if(!sana)return ""
  return new Date(sana).toLocaleDateString("en-US",{
    month:"short",
    day:"numeric",
    year:"numeric"
  })
}
