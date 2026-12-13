const express = require('express');
require('dotenv').config();

const connectDB=require('./config/dbConnect.js');
const taskRoutes=require('./routes/taskRoutes.js');

const app=express();

app.use(express.json());
app.use('/api/tasks',taskRoutes);

connectDB().then(()=>{
    app.listen(5000,()=>{
        console.log('Server is running on port 5000');
    });
});