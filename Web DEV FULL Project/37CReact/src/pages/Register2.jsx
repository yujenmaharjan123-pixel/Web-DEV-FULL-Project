import React from 'react'
import { useState } from 'react'
import toast from 'react-hot-toast'
const Register2 = () => {
const [Data, setData] = useState({
  name: '', email: '', phone: '', password: ''
});

// const handleChangeTwo = (e) => {
//   setData({...Data, [e.target.name]: e.target.value });
// }

const handleChange = (e) => {
  const { name, value } = e.target;
  setData(prevData => ({
    ...prevData,
    [name]: value
  }));

}
const submit = () => {
  if (Data.name === '' || Data.email === '' || Data.password === '') 
    return toast.error("Please enter all fields");
}
toast.success(`Thank you for your registration ${Data.name} `)

    return (
        <div>
          <from  className='mt-10'>

        <input type="text" name="name" value={Data.name}
            className='border border-amber-300 m-2 p-2'
            onChange={handleChange} placeholder='name' />

            <input type="text" name="email" value={Data.email}
            className='border border-amber-300 m-2 p-2'
            onChange={handleChange} placeholder='email' />

            <input type="text" name="password" value={Data.password}
            className='border border-amber-300 m-2 p-2'
            onChange={handleChange} placeholder='password' />



          </from>
          <button onClick={submit} className='bg-blue-500 text-white p-2 rounded'>Submit</button>

        </div>
    );
}
export default Register2;
