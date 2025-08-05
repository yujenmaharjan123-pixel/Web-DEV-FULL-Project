 //import React from 'react'
 //import { useState } from 'react'
 //import toast from 'react-hot-toast';
 //const Register = () => {
 //    const [name, setName] = useState(" ");
 //    const submit=()=>{
 //        if (name ===""){
 //            return toast.error("Enter data in the field")
   //      }
   //      toast.success("Data submitted successfully")
   //  }
 // return (
   //  <div>
     //  <input className=' border border-amber-900 m-4'  type="text" required 
       //onChange={(e)=>setName(e.target.value)} placeholder='Enter your name'/>
      // <input className=' border border-amber-900 m-4' type="email" required onChange={(e)=>setName(e.target.value)}  placeholder='Enter your email' />
      // <input className=' border border-amber-900 m-4' type="Contact" required onChange={(e)=>setName(e.target.value)}  placeholder='Enter your contact number' />
      // <input className=' border border-amber-900 m-4' type="password" required onChange={(e)=>setName(e.target.value)}  placeholder='Enter your password' />
      // <button onClick={submit} > Click me </button>
      // <p> Fill Your Details </p>
   //<p> {name} </p>
      
   //  </div>
 // )
 //}

// export default Register



import React from "react";
import { useState } from "react"
import toast from "react-hot-toast";
import { CreateUserApi } from "../api/api";

function Register() {
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    // const [phone, setPhone] = useState('');
    const [password, setPassword] = useState('');

    // const [error, setError] = useState('');

    const submit = async () => {
        if (name === '' || email === '' || password === '') {
            // setError('please enter all field');
            return toast.error("please enter all field")
        }
        try {
          const formData = new FormData();
          formData.append('userName',name);
          formData.append('email',email);
          formData.append('password',password);
          const response = await CreateUserApi(formData);
          if (response.data.success) {
            return toast.success(response.data.message)
          }
          else {
            return toast.error(response.data.message);
          }
        }
        catch (err) {
            // setError('Error submitting form');
            return toast.error("Error creating user:",err);
        }

    //     toast.success(`thank you for your registration ${name} \n
    //       Enter your email is ${email} \n and your phone number is ${phone} \n
    //       Your password is ${password}`);
    }

    return (
        <div>
          <from  className='mt-10'>
            <input className='border border-amber-900 m-4' type="text" required 
              onChange={(e) => setName(e.target.value)} placeholder='Enter your name' />
            <input className='border border-amber-900 m-4' type="email" required 
              onChange={(e) => setEmail(e.target.value)} placeholder='Enter your email' />
            {/* <input className='border border-amber-900 m-4' type="tel" required 
              onChange={(e) => setPhone(e.target.value)} placeholder='Enter your contact number' /> */}
            <input className='border border-amber-900 m-4' type="password" required 
              onChange={(e) => setPassword(e.target.value)} placeholder='Enter your password' />
            <button onClick={submit} className='bg-blue-500 text-white p-2 rounded'>Submit</button>

          </from>
        </div>
    );
}
export default Register;