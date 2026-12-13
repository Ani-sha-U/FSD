const Task = require('../models/taskModel');

const getAllTasks = async (req, res) => {
    try{
        const tasks = await Task.find();
        res.status(200).json(tasks);
    }
    catch(error){
        res.status(500).json({message: error.message});
    }
};

const createTask = async (req, res) => {
    try{
        const { title, description, status } = req.body;
        if(!title || !description){
            return res.status(400).json({message: 'Title and description are required'});
        }
        const task = await Task.create({title, description, status});
        res.status(200).json(task);
    }
    catch(err){
        res.status(400).json({message:'Server Error'});
    }
};

const editTask = async (req,res) =>{
    try{
        const task = await Task.findByIdAndUpdate(req.params.id, req.body, {new:true, runValidators:true});
        if (!task){
            res.status(404).json({message:"Task not found"});
        }
        res.status(200).json(task);
    }
    catch(err){
        res.status(400).json({message:'Server Error'});
    }
};

const deleteTask = async (req,res)=>{
    try{
        const task = await Task.findByIdAndDelete(req.params.id);
        if (!task){
            res.status(404).json({message:"Task not found"});
        }
        res.status(200).json(task);
    }
    catch(err){
        res.status(400).json({message:'Server Error'});
    }
};

module.exports={getAllTasks,createTask,editTask,deleteTask};
