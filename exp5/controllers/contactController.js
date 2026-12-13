const Contact = require('../models/contactModel');

const handleError=(res,err)=>{
    res.status(500).json({message:"Server Error"});
};

const getAllContacts=async (req,res)=>{
    try{
        const contacts = await Contact.find();
        res.status(200).json(contacts);
    }
    catch(err){
        handleError(res,err);
    }
};

const getContact = async (req,res)=>{
    try{
        const contact=await Contact.findById(req.params.id);
        if(!contact){
            return res.status(404).json({message:"Contact Not Found"})
        }
        res.status(200).json(contact);
    }
    catch(err){
        handleError(res,err);
    }
};

const createContact= async (req,res)=>{
    try{
        const {name,email,phone}=req.body;
        if(!name||!email||!phone){
            return res.status(400).json({message:"All fields are required"});
        }
        const contact = await Contact.create({name,email,phone});
        res.status(201).json(contact);
    }
    catch(err){
        handleError(res,err);
    }
};

const editContact =async (req,res)=>{
    try{
        const contact = await Contact.findByIdAndUpdate(req.params.id, req.body, {new:true, runValidators:true});
        if(!contact){
            return res.status(404).json({message:"Contact Not Found"})
        }
        res.status(200).json(contact);
    }
    catch(err){
        handleError(res,err);
    }
};

const deleteContact =async (req,res)=>{
    try{
        const contact = await Contact.findByIdAndDelete(req.params.id);
        if(!contact){
            return res.status(404).json({message:"Contact Not Found"})
        }
        res.status(200).json({message:"Contact Deleted Successfully"});
    }
    catch(err){ 
        handleError(res,err);
    }
};

module.exports ={getAllContacts,getContact,createContact,editContact,deleteContact};