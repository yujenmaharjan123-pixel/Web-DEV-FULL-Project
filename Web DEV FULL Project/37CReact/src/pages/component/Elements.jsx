// import React from 'react'

// const Elements = () => {
//   return (
//     <div>
      
//     </div>
//   )
// }

// export default Elements

export function Buttons({text, onClick, className }) {
    return (
        <div>
        <button onClick ={onClick} className={`${className ? className: 'bg-green-500 text-white p-2 m-2 rounded-2x1'}`}>
            {text} </button>
        </div>
    )
}
