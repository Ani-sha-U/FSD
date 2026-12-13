const express = require('express');
const cors = require('cors');
const mongoose = require('mongoose');

const app=express();
app.use(express.json());
app.use(cors());

mongoose.connect('mongodb://localhost:27017/mydatabase')

const Task = mongoose.model('Task', new mongoose.Schema({
    title:String,
    description:String,
    completed:{type:Boolean, default:false}
}));

app.get('/tasks', async (req, res) => {
    const tasks = await Task.find();
    res.send(tasks);
});

app.post('/tasks', async (req, res) => {
    const task = new Task(req.body);
    await task.save();
    res.send(task);
});

app.delete('/tasks/:id', async (req, res) => {
    const task = await Task.findByIdAndDelete(req.params.id);
    res.send(task);
});

app.listen(3000, () => {
    console.log('Server is running on port 3000');
});