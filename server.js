const express = require('express');
const mongoose = require('mongoose');

const app = express();

app.use(express.json());
mongoose.connect('mongodb://127.0.0.1:27017/blogDB')
.then(()=>{
    console.log("MongoDB Connected");
})
.catch((err)=>{
    console.log(err);
});

const blogRoutes = require('./routes/blogroutes');
app.use('/api', blogRoutes);
app.get('/', (req,res)=>{
    res.send("Blog API Running");
});
app.listen(3000, ()=>{
    console.log("Server running on port 3000");

});