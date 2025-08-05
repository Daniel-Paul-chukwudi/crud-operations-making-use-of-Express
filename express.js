//'first install express'
//https://facebook.com/home
//protocol/domain Name or base Url/ path and or endpoint and all together is an API
// to install globally npm install -g "the name of the module"
// MVC is a way of writing code i.e the skelenton/frame of how we write code
// Model Views Controller
const PORT = 420
const express = require('express')
const app = express()
const uuid = require('uuid').v4
// or const {v4:uuid}=require('uuid')
//then when we call it we use uuid() instaed of just uuid
const studentDb= require('./studentDb.json')
const fs= require("fs")
const { error } = require('console')
const { loadavg } = require('os')


//use the express body-parser t o convert json to readable format automaticaly
app.use(express.json())

// function for wrting to file
const writeTODb= (content)=>{
        fs.writeFile('./studentDb.json',JSON.stringify(content,null,2),'utf-8',(error,data)=>{
        if(error){
            console.log("Error writing to file",error);
            
        }else{
            data
        }
    })
    }


//read
app.get('/',(req,res)=>{
    res.status(200)// to send your status code
    res.send('Welcome to Festac hub')// the express version of res.end
})

//create a new student
app.post('/create-student',(req,res)=>{
    const {name,isMarried,role,gender,age}= req.body  //this time we need to call the body property from the req and not create a new var
    const student={
        id:uuid(), // or id:uuid()
        name,
        role,
        gender,
        age,
        isMarried
    }
    studentDb.push(student)

    writeTODb(studentDb)

    // or you can use function declearation so u can dclear it last but call it anywhere
    // function writeTODb(content){
    //     fs.writeFile('./studentDb.json',JSON.stringify(content,null,2),'utf-8',(error,data)=>{
    //     if(error){
    //         console.log("Error writing to file",error);
            
    //     }else{
    //         data
    //     }
    // })
    // }
    

    // to send your status code
    res.status(201).json({
        message:"student created successfully",
        data:student
    })// the express version of res.end
})

app.get('/view-students',(req,res)=>{
    // res.status(200)// to send your status code
    // res.send('These are all the students',studentDb)// the express version of res.end
    // res.status(200).json({
    //     message:"These are all the students",
    //     data:studentDb
    // })
    //OR
    if (studentDb.length >0){
        res.status(200).json({
        message:"These are all the students",
        data:studentDb
    })
    }else{
        res.status(200).json({
            message: "No student available",
        })

    }
})
//get a single student
app.get('/student/:id',(req,res)=>{//here is assigns anything after student/ to id then we call for id in params
    // console.log(req.params.id); 
    const studentId = req.params.id
    // console.log(studentId);
    
    const student = studentDb.find((x)=>{return x.id === studentId})
    // console.log(student);
    if(!student){
        res.status(404).json({
            message:"student not found"
        })
    }else{
        res.status(200).json({
            message:"here you go",
            data:student
        })
    }

        
})

// update or edit
app.put("/update-student/:id",(req,res)=>{
    // console.log(req.url); 
    const studentId = req.params.id
    // console.log(studentId);
    //Extract the required fields from the request body
    // const {name,isMarried,role,gender,age}= req.body  
    const update = req.body
    // console.log('this is req.body',req.body);
    
    //find the particular student by thier id
    const studentindex = studentDb.findIndex((x)=>{return x.id === studentId})

    const target = studentDb.find((x)=>{return x.id === studentId})
    /* we make use of the spread operator (...firstitem or olditem ,...seconditem or new) to combine the two while 
    avoid avoiding an item that already exits  */  
    // console.log('studentdb at the index',studentDb[studentindex]);
    //check if student exists
    if(studentindex === -1){
        res.status(404).json({
            message:"student not found"
        })
    }else{
        // const updateddata={
        // name,
        // role,
        // gender,
        // age,
        // isMarried
        // }
        // console.log('updated data',updateddata);
        // const update = studentDb[studentindex]={...studentDb[studentindex],...updateddata}
        // console.log('spread operator on item',update);
        // console.log('new student db',studentDb[studentindex]);
        // console.log(target);

    // console.log(Object.keys(target));

    // console.log(Object.keys(update));

    Object.keys(update).forEach((x)=>{
        // console.log(x);
        target[x]=update[x]
        // console.log(target[x]);
    })
    console.log(target);
    console.log(studentDb);
    writeTODb(studentDb)
        
    res.status(200).json({
        message:"student updated successfully",
        data:studentDb[studentindex]
    })

    }
})

app.delete('/delete-student/:id',(req,res)=>{
    const studentId = req.params.id
    const studentindex = studentDb.findIndex((x)=>{return x.id === studentId})

    
    if(studentindex === -1){
        res.status(404).json({
            message:"student not found"
        })
    }else{
        studentDb.splice(studentindex,1)
        console.log(studentDb);
        writeTODb(studentDb)
        }

    res.status(200).json({
        message:"student deleted successfully",
        data:studentDb
    })
    
})


app.listen(PORT,()=>{
    console.log(`server is running on port: ${PORT} yeahhhhh boiiiii`);
    // console.log(studentDb); 
    
    
})
