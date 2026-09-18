import Express from "express";
import morgan from 'morgan'
import cookieParser from 'cookie-parser'
import bodyParser from "body-parser";
import cors from 'cors'
import AuthRouter from './routes/auth.routes.js'
import ProductRouter from './routes/product.routes.js'
import CardRouter from './routes/card.routes.js'
import OrderRouter from "./routes/orders.routes.js"

const app = Express()

const corsOptions = {
    origin: "http://localhost:5173",
    methods: 'GET, POST',
    optionsSuccessStatus: 200

}

app.use(cors(corsOptions))

app.use(morgan('dev'))
app.use(cookieParser())
app.use(bodyParser.json())
app.use(Express.urlencoded({extended:true}))
app.use("/api/auth/", AuthRouter)
app.use('/uploads', Express.static('uploads'));
app.use("/api/product/", ProductRouter)
app.use("/api/card/", CardRouter)
app.use("/api/orders", OrderRouter)

app.listen(3000, ()=>{
    console.log("Server on port 3000")
})