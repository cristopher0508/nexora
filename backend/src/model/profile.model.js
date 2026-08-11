import db from '../config/db.js'

 const createCompanyProfile = async(company_name, company_email, country_origin,description, address,
     photo, type_products, user_id)=>{
        try{
            const query = 'INSERT INTO company_profiles(company_name, company_email, country_origin, description, address, photo,Type_products, user_id)'
            const queryComplete = query + 'VALUES ($1,$2,$3,$4,$5,$6,$7,$8)'
            const result = await db.query(queryComplete, [company_name, company_email, country_origin, description, address, photo, type_products,
                user_id
            ])
            
            return result.rows[0]
        }catch(error){
            console.log(`Hubo un error,  ${error}`)
        }

}

 const createIndividualProfile = async(
    name, description,address,phone,identity_card,country,city,age,photo,email,user_id) =>{
    try{
        const query = 'INSERT INTO individual_profiles(name, description, address,phone,identity_card,country,city,age,photo,email,user_id)'
        const queryComplete = query + 'VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11)'
        const result = await db.query(queryComplete, [name,description,address,phone,identity_card,country,city,age,photo,email,user_id])
        return result.rows[0]

    }catch(error){
        console.log(`Hubo un error  ${error}`)
    }
}

export default {createCompanyProfile, createIndividualProfile}

