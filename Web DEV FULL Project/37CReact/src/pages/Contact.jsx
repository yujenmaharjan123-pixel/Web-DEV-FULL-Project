import React from 'react'
import { useState } from 'react'
const Contact = () => {
 const [liked, setLiked] = useState(false);
  return (
    <div className='flex flex-col'>
 < button onClick={ ()=>setLiked(!liked)}
  className={`${ liked ? "bg-red-300" : "bg-blue-300"}
   rounded text-white`} >
  {liked ? "Loved ❤️": "Like 👍"}
 </button>


    </div>
  )
}

export default Contact
