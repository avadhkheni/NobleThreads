import axios from "axios"
import { useEffect, useState } from "react"

export default function Card() {

    const [api,setApi]=useState({
     name:"",
     image:""
    })

    const  fetchUser = async()=>{
      const res = await axios.get("https://randomuser.me/api/")
      setApi({name:res.data.results[0].name.first,
                image:res.data.results[0].picture.medium
      })}

    useEffect( ()=>{
       fetchUser()
    },[])
      
    return(
        <>
       
        {api.image && <img className="photo" src={api.image} alt="User" />} <br />
        <h1>{api.name}</h1>
        <button onClick={fetchUser}>
           rereander
       </button>

       
        </>
    )
}
