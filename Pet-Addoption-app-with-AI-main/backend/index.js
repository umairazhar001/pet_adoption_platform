require("dotenv").config()

const express = require("express")
const mongoose = require("mongoose")
const multer = require("multer")
const usermodel = require("./model/user.model")
const cors = require("cors")
const connectDb = require("./config")
const jwt = require("jsonwebtoken")
const joi = require("joi")
const path = require("path")
const bcrypt = require("bcrypt")
const Petmodel = require("./model/pet.model")
const app = express()

app.use(express.json())
app.use(express.urlencoded({extended:false}))

const fs = require('fs');
const Adoption = require("./model/Adoption")
const uploadDir = 'uploads';

// Create uploads directory if it doesn't exist
if (!fs.existsSync(uploadDir)) {
  fs.mkdirSync(uploadDir, { recursive: true });
}

let JWT_SECRET = process.env.JWT_SECRET
const MONGODB_URL = process.env.MONGODB_URL


app.use(cors())

let PORT = 5000

const signupValidation = (req,res,next) => {
    const schema = joi.object({
        username: joi.string().email().required(),

        password: joi.string().min(4).max(100).required(),

    })

    const {error} = schema.validate(req.body)
    if (error) {
        return res.status(400).json({
            message:"Bad request",error
        })
    }

    next()
}


const signinValidation = (req,res,next) => {
    const schema = joi.object({
        username: joi.string().email().required(),

        password: joi.string().min(4).max(100).required(),

    })

    const {error} = schema.validate(req.body)
    if (error) {
        return res.status(400).json({
            message:"Bad request",error
        })
    }

    next()
}

function ensureAuthenticated (req,res, next){

 const auth = req.headers["authorization"]
 if (!auth) {
    return res.status(403).json({
        message:"unauthorized , JWT token is required"
    })
 }

 try {
    const decoded = jwt.verify(auth,JWT_SECRET)
    req.user = decoded
    next()
 } catch (error) {
    return res.status(403).json({
        message:"unauthorized, JWT token is wrong or expired"
    })
 }
}


// Multer configuration for file uploads
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, 'uploads/');
  },
  filename: (req, file, cb) => {
    const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
    const ext = path.extname(file.originalname);
    cb(null, 'pet-' + uniqueSuffix + ext);
  }
});

const fileFilter = (req, file, cb) => {
  const allowedTypes = ['image/jpeg', 'image/png', 'image/gif', 'image/jpg'];
  if (allowedTypes.includes(file.mimetype)) {
    cb(null, true);
  } else {
    cb(new Error('Invalid file type. Only JPEG, PNG, and GIF are allowed.'), false);
  }
};

const upload = multer({
  storage: storage,
  limits: {
    fileSize: 5 * 1024 * 1024 // 5MB limit
  },
  fileFilter: fileFilter
});

// Serve uploaded images statically
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));


app.post("/signup",signupValidation, async function(req,res){

    try {
        
    const {username, password} = req.body
    console.log(username, password);

    const existUser = await usermodel.findOne({
        username,
    })

    if (existUser) {
        return res.send({
            message:"user is already exists, you can login",
            success: false
        })
    }
    const userModel = new usermodel({username, password})

    userModel.password = await bcrypt.hash(password, 10)

    await userModel.save()

    res.status(201).json({
        message:"signup successfully",
        success: true
    })

    } catch (error) {
        res.status(201).json({
            message:" Internal server error",
            success: false
        })
    }

})



app.post("/signin",signinValidation, async function(req,res){

    try {
        
    const {username, password} = req.body
    console.log(username, password);

    const user = await usermodel.findOne({
        username,
    })

    const errorMsg = "Authentication failed email or password is wrong"

    if (!user) {
        return res.send({
            message: errorMsg,
            success: false
        })
    }

    const isPassEqual = await bcrypt.compare(password, user.password)

    if (!isPassEqual) {
        return res.status(403).json({
            message:errorMsg, 
            success: false
        })
    }

    const token = jwt.sign({
        username: user.username, _id: user._id
    }, JWT_SECRET, {
        expiresIn:"24h"
    })

    res.json({
        message:"Login successfull",
        success: true,
        token ,
        username
    })

    } catch (error) {
        res.status(201).json({
            message:" Internal server error",
            success: false
        })
    }

})


app.post('/api/pets', upload.single('petImage'), async (req, res) => {
    try {
      const { petName, petAge, petType, location, email, phone } = req.body;
  
      console.log(petName, petAge, petType, location, email, phone);
      
      
      if (!req.file) {
        return res.status(400).json({ error: 'Pet image is required' });
      }
  
      const newPet = new Petmodel({
        petName,
        petAge,
        petType,
        location,
        email,
        phone,
        imagePath: req.file.path
      });
  
      const savedPet = await newPet.save();
      
      res.status(201).json({
        message: 'Pet registered successfully',
        pet: {
          id: savedPet._id,
          petName: savedPet.petName,
          petAge: savedPet.petAge,
          petType: savedPet.petType,
          location: savedPet.location,
          email: savedPet.email,
          phone: savedPet.phone,
          imageUrl: `/uploads/${path.basename(savedPet.imagePath)}`
        }
      });
    } catch (error) {
      console.error('Error saving pet:', error);
      res.status(500).json({ 
        error: 'Failed to register pet',
        details: error.message 
      });
    }
  });
  
  
  app.get('/api/pets', async (req, res) => {
    try {
      const pets = await Petmodel.find().sort({ createdAt: -1 });
      const petsWithUrls = pets.map(pet => ({
        ...pet.toObject(),
        imageUrl: `/uploads/${path.basename(pet.imagePath)}`
      }));
      res.json(petsWithUrls);
    } catch (error) {
      res.status(500).json({ error: 'Failed to fetch pets' });
    }
  });
  
  
  app.get('/api/pets/:id', async (req, res) => {
    try {
      const pet = await Petmodel.findById(req.params.id);
      if (!pet) {
        return res.status(404).json({ error: 'Pet not found' });
      }
      
      const petWithUrl = {
        ...pet.toObject(),
        imageUrl: `/uploads/${path.basename(pet.imagePath)}`
      };
      
      res.json(petWithUrl);
    } catch (error) {
      res.status(500).json({ error: 'Failed to fetch pet' });
    }
  });


  app.post('/api/adoptions', async (req, res) => {
    const adoption = new Adoption({
      pet: req.body.petId,
      userInfo: req.body.userInfo,
      status: 'pending',
      dateSubmitted: new Date()
    });
  
    try {
      const savedAdoption = await adoption.save();
      
      // Here you would typically send email notifications
      // await sendAdoptionNotification(savedAdoption);
      
      res.status(201).json(savedAdoption);
    } catch (err) {
      res.status(400).json({ message: err.message });
    }
  });
  


// Error handling middleware
  app.use((err, req, res, next) => {
    console.error(err.stack);
    
    if (err instanceof multer.MulterError) {
      return res.status(400).json({ 
        error: 'File upload error',
        details: err.message 
      });
    }
    
    res.status(500).json({ 
      error: 'Something went wrong',
      details: err.message 
    });
  });
  


app.listen(PORT,function(){
    connectDb(MONGODB_URL)
    console.log(`server is runnning on PORT ${PORT}`);
    
})
