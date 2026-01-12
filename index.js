const express = require('express');
const app = express();
app.use(express.json());

const users =[{
    username : 'sifti',
    password : 'pass123',
    token : 1
}];

app.post('/signup',(req,res)=>{
    const newUser = req.body.username;
    const newPass = req.body.password;
    users.push({username: newUser,
        password : newPass});
    res.json("You have Signed Up");

});

function generateToken(){
    let options = ['a', 'b', 'c', 'd', 'e', 'f', 'g', 'h', 'i', 'j', 'k', 'l', 'm', 'n', 'o', 'p', 'q', 'r', 's', 't', 'u', 'v', 'w', 'x', 'y', 'z', 'A', 'B', 'C', 'D', 'E', 'F', 'G', 'H', 'I', 'J', 'K', 'L', 'M', 'N', 'O', 'P', 'Q', 'R', 'S', 'T', 'U', 'V', 'W', 'X', 'Y', 'Z', '0', '1', '2', '3', '4', '5', '6', '7', '8', '9'];

    let token ="";
    for(let i = 0 ; i<32 ; i++){
        token += options[Math.floor(Math.random() * options.length)];
    }
    return token;
}

app.post('/signin' , (req,res)=>{
    const newUser = req.body.username;
    const newPass = req.body.password;

    let user = users.find(user => user.username === newUser && user.password === newPass);

    if(user){
        const newToken = generateToken();
        user.token = newToken;
        res.json(newToken);
        console.log(users);
    }else{
        res.status(403).json("Invalid username or password");
    }

});

app.get('/me', (req,res)=>{
    const token = req.headers.authorization;
    const user = users.find(user => user.token === token);
    if(user){
        res.json(user.username);
    }else{
        res.status(401).json("Unauthorized");
    }
})

app.listen(3000, ()=>{
    console.log("Listening at http://localhost:3000");
})