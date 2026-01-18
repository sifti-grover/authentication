const express = require('express');
const app = express();
const bcrypt = require('bcryptjs');
const JWT = require('jsonwebtoken');
app.use(express.json());
const JWT_SECRET = "sifti_random_secret_key_123";

const users = [];

app.get("/" , (req,res)=>{
    res.sendFile(__dirname + "/public/index.html");

})

app.post('/signup' , async (req,res)=>{
    const username = req.body.username;
    const password = await bcrypt.hash(req.body.password , 10);
    users.push({
        username : username,
        password : password
    });
    res.json("You have signed up");
});

app.post('/signin', async (req,res)=>{
    const username = req.body.username;
    const password = req.body.password;
    let user = users.find(user => user.username === username);

    if(user){
        let pass = await bcrypt.compare(password , user.password);
        if(pass){
            const token = JWT.sign({username : username} , JWT_SECRET);
            res.json({token: token});
        }else{
            res.status(403).json("Incorrect password");
        }
    }else{
        res.status(401).json("User Not Found");
    }

});  
const auth = (req,res,next)=>{
    const token = req.headers.authorization;
    const decodedData = JWT.verify(token , JWT_SECRET);
    if(decodedData){
        req.user = decodedData;
        next();
    }else{
        res.status(401).json("Unauthoirzed access");
    }
}

app.get('/me', auth , (req,res)=>{
    res.json({username : req.user.username});

});

app.listen(3001,()=>{
    console.log("Listening at http://localhost:3001");
})
