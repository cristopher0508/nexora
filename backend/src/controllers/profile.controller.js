import ProfileModel from '../model/profile.model.js'




export const createProfile = async(req, res)=>{
    console.log(req.body)
    console.log(req.file)
    let newProfile;
    try{
    if(req.body.account_type == "company"){
        const {company_name, company_email, country_origin, description, address, type_products,
            account_type, user_id
        } = req.body
        const {filename} = req.file
         newProfile = await ProfileModel.createCompanyProfile(
            company_name, company_email, country_origin, description, address, filename, type_products, parseInt(user_id)
        )
    }
    return res.status(200).json({message:"Usuario creado exitosamente", profile:newProfile})
    }catch(error){
        console.log(error)
        return res.json({message: "Hubo un error"})
    }
    
}

export const showCompanyProfile = async(req, res)=>{
    const companyProfile = await ProfileModel.showCompanyProfile(req.params.id)
    return res.json(companyProfile)

}