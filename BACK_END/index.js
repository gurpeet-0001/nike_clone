import dotenv from "dotenv"
dotenv.config()
import cors from "cors";
import express from "express"
import connectDB from "./src/database/database.js"
import categoryRouter from "./src/routers/categoryRouter.js"
import OrderRouter from "./src/routers/orderRouter.js"
import productRouter from "./src/routers/productRouter.js"
import paymentRouter from "./src/routers/paymentRouter.js"
import cartRouter from "./src/routers/cartRouter.js"
import wishlistRouter from "./src/routers/wishlistRouter.js"
import userRouter from "./src/routers/userRouter.js"
const app = express()
const port = 4000

app.use(cors());
app.use(express.json())
app.use('/category',categoryRouter)
app.use('/order',OrderRouter)
app.use('/product',productRouter)
app.use('/payment',paymentRouter)
app.use('/cart',cartRouter)
app.use('/wishlist',wishlistRouter)
app.use('/user',userRouter)
app.get('/', (req, res) => {
  res.send('Hello World!')
})
connectDB();
app.listen(port, () => {
  console.log(`Example app listening on port ${port}`)
})
