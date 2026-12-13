const express=require('express');
require('dotenv').config();

const connectDB=require('./config/dbConnect.js');
const contactRoutes=require('./routes/contactRoutes.js');

const app = express();

app.use(express.json());
app.use('/api/contacts', contactRoutes);

connectDB().then(()=>{
    app.listen(5000, ()=>{
        console.log('Server is running on port 5000');
    });
});