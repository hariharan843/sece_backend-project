const nodemailer=require('nodemailer');
require('dotenv').config()

let sendemail=async(email,username)=>{
    //Create a transporter
let transporter=await nodemailer.createTransport({
    service:"gmail",
    auth:{

        user:'process.env.GMAILUSER',
        pass:'process.env.GMAILPASS'

    }
})
let messageformat={
    from:'process.env.GMAILUSER',
    to:'hariharan.b2025it@sece.ac.in',
    subject:"Account Creation",
    text:"Hi,${username} your account is created succesfully",
    html:"<b>Hi,${username} your account is created successfully</b>",
}


//send a mail
await transporter.sendMail(messageformat)
console.log("email sent")
}

module.exports=sendemail;