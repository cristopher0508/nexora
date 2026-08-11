import multer from 'multer'
import fs from 'fs'
import path from 'path'

const storage = multer.diskStorage({
    destination: (req, file, cb)=>{
        const account_type = req.body.account_type;
        let uploadPath ;
        if(account_type == "company"){
            uploadPath = "uploads/company_images";
        }
        else if(account_type == "individual"){
            uploadPath = "uploads/individual_images"
        }else{
            return cb(new Error("Account_type invalido o no enviado"))
        }

        fs.mkdirSync(uploadPath, {recursive:true})

        cb(null, uploadPath)
    },
    filename: (req, file, cb)=>{
        const uniqueSuffix = Date.now() + "-" + Math.round(Math.random() * 1e9)
        const ext = path.extname(file.originalname)
        cb(null, `${uniqueSuffix}${ext}`)
    }

})

const upload = multer({storage:storage})

export default upload ;