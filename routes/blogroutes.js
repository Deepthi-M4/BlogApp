const express = require('express');
const router = express.Router();
const Blog = require('../models/blog');

router.post('/blogs', async(req,res)=>{
    try{
        const newBlog = new Blog(req.body);
        const savedBlog = await newBlog.save();
        res.status(201).json(savedBlog);
    }
    catch(err){
        res.status(500).json({message:err.message});
    }
});

router.get('/blogs', async(req,res)=>{
    try{
        const blogs = await Blog.find();
        res.json(blogs);
    }
    catch(err){
        res.status(500).json({message:err.message});
    }
});

router.get('/blogs/:id', async(req,res)=>{
    try{
        const blog = await Blog.findById(req.params.id);
        res.json(blog);
    }
    catch(err){
        res.status(500).json({message:err.message});
    }
});

router.put('/blogs/:id', async(req,res)=>{
    try{
        const updatedBlog = await Blog.findByIdAndUpdate(
            req.params.id,
            req.body,
            {new:true}
        );
        res.json(updatedBlog);
    }
    catch(err){

        res.status(500).json({message:err.message});
    }
});

router.delete('/blogs/:id', async(req,res)=>{
    try{
        await Blog.findByIdAndDelete(req.params.id);
        res.json({message:'Blog Deleted Successfully'});
    }
    catch(err){
        res.status(500).json({message:err.message});
    }
});

module.exports = router;