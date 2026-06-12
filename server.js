const express=require('express');
const mongoose=require('mongoose');
const cors=require('cors');
require('dotenv').config();
const app=express();
app.use(cors());
app.use(express.json());
app.use('/api/contact',require('./routes/contactRoutes'));
mongoose.connect(process.env.MONGO_URI)
.then(()=>console.log('MongoDB Connected'));
app.listen(5000,()=>console.log('Server Running'));
