const mongoose=require('mongoose');

async function connectDB(){
    try{
        await mongoose.connect(process.env.CONNECTION_STRING);
        console.log('MongoDB connected');
    }catch(err)
    {
        console.log(err);
        process.exit(1);
    }
}
module.exports=connectDB;