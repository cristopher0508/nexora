import React from 'react'
import NexoraLogo from  '../assets_components/nexora-logo.png'
import '../css_components/individual_form.css'

export const IndividualForm = ():React.ReactNode=>{
    return(
        <div className='container'>
            <form className='individual-form'>
                <div className='div-container-img'>
                <img src={NexoraLogo} alt="" className='img-logo'  />
                </div>
                <h2 className='title-individual-logo'>Register your individual Profile</h2>
                <label htmlFor="">Name:</label>
                <input type="text" name="name" id="" className='input_form' />
                <label htmlFor="">Description:</label>
                <textarea name="description" id="" className='textarea_form'></textarea>
                <label htmlFor="">Address:</label>
                <textarea name="address" id="" className='textarea_form'></textarea>
                <label htmlFor="">Phone:</label>
                <input type="number" name="phone" id=""  className='input_form'/>
                <label htmlFor="">identity_card:</label>
                <input type="text" name="identity_card" id="" className='input_form' />
                <label htmlFor="">Country:</label>
                <input type="text" name="country" id="" className='input_form' />
                <label htmlFor="">City:</label>
                <input type="text" name="city" id="" className='input_form' />
                <label htmlFor="">Age:</label>
                <input type="text" name="Age" id="" className='input_form' />
                <label htmlFor="">Email:</label>
                <input type="email" name="email" id="" className='input_form' />
                <label htmlFor="">Photo:</label>
                <input type="file" accept='image/*' name="Photo" id=""  />
                <button type="button" className="button_form">Sign Up</button>
                               
            </form>
        </div>
    )
}