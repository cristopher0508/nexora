import React, { useState, useContext, useEffect}  from 'react';
import axios from 'axios';
import "../css/createuser.css"
import NexoraLogo from '../assets/nexora-logo.png'
import { useNavigate } from 'react-router-dom';
import { UserContext } from '../context/Authcontext';


interface form {
    name: string,
    email : string,
    password: string,
    account_type: "individual"|"company"
}


export const CreateUser = ()=>{
    const datos = localStorage.setItem("user", "")
    useEffect(()=>{
        console.log(datos)

    }, [datos])
    
    
    const navigate = useNavigate()
    const [data, setData] = useState<form>({
        name: "",
        email:"",
        password: "",
        account_type: "individual"

    })

    const handleSubmit =  (event: React.FormEvent<HTMLFormElement>): void  =>{
        event.preventDefault()
        console.log(data)
        
        try{
         const trimedName = data.name.trim()
         const trimedEmail = data.email.trim()
         const trimedPassword = data.password.trim()
         const trimedAccount = data.account_type
         if(!trimedName || !trimedEmail || !trimedPassword){
            console.log("complete los campos")

         }
         const cleanData: form = {
            name:trimedName,
            email:trimedEmail,
            password: trimedPassword,
            account_type: trimedAccount
         }
         setData(cleanData)
         axios.post("http://localhost:3000/api/auth/create-user", data)
         .then((res)=>{
            console.log(res)
            if(res.request.status == 200){
             navigate("/login-user")
            }
         })
         .then((data)=>{
            console.log(data)
           
         })
         .catch((error)=>{
            console.log(error)
         })
         

        }catch(error){
            console.log(error)
        }
    }

    const handleChange = (e: any): void=>{
        setData((prevData)=>({
            ...prevData,
            [e.target.name]:e.target.value
        }))
    }
    return(
        <div className='container-form'>
         <form className="user-form" onSubmit={handleSubmit}>
            <div className='img-container'>
                <img src={NexoraLogo} alt="" className="logo"  />
            </div>
            <input type="text" className="input-form"placeholder='Name' name="name"
            onChange={handleChange} autoComplete='off' />
            <input type="email" className="input-form"placeholder='email' name="email"
            onChange={handleChange} autoComplete='off'/>
            <input type="password" className="input-form" placeholder='password' name="password"
            onChange={handleChange} autoComplete='off'/>
            <label  className="text-label">
                Elegi el tipo de cuenta           
                 </label>
            <select 
                 className='select-form'
                 name="account_type" 
                 value={data.account_type}
                 onChange={handleChange}
                >
                    <option value="individual">individual</option>
                    <option value="company">company</option>
            </select>
          
            
            
                
            <button type="submit" className='button-form'>Submit</button>

         </form>
        </div>
    )
}