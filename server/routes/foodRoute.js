import express from "express"
import { addFood, listfood, removeFood} from "../controllers/foodController.js"
import multer from "multer" // image storage system

const foodRouter = express.Router();

// image storage Engine
const storage = multer.diskStorage({
    destination:"uploads",
    filename:(req,file,cb)=>{  // cb means callback
        return cb(null,`${Date.now()}${file.originalname}`)
    }
})
const upload = multer({storage:storage})

// path to access function 
foodRouter.post("/add",upload.single("image"),addFood)
foodRouter.get("/list",listfood)
foodRouter.post("/remove",removeFood)

export default foodRouter;