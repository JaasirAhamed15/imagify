import express from 'express'
import { generateImage } from '../controllers/imageController.js'
import userAuth from '../middlewares/auth.js'


const imageRouter=express.Router()

imageRouter.post('/generate-image',userAuth,generateImage)


//endpoint- http://localhost:4000/api/image/generate-image

export default imageRouter

