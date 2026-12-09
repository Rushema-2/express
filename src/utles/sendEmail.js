import nodemailer from "nodemailer";
import dotenv from "dotenv";

dotenv.config();



const transport=nodemailer.createTransport({
      service:"gmail",
      auth:{
        user:process.env.USER_EMAIL,
        pass:process.env.USER_PASS
      }
})

const messageInfo={
    from:process.env.USER_EMAIL,
    to:["mugisha108@gmail.com",process.env.USER_EMAIL,"bikorimanafabrice800@mail.com"],
    subject:"send email with nodemailer",
    text:"Hello ,coding Nyabiheke, This is a text email from nodemailer"
}


const sendEmail = async () => {
    try {
        const info = await transport.sendMail(messageInfo);

        console.log("Email sent successfully!");
        console.log("Message ID:", info.messageId);

        return info;
    } catch (error) {
        console.error("Email sending failed:", error.message);
        return null;
    }
};

//emailnotification

function emailNotification (userInfo){

    const emailDescription = {
        from:process.env.USER_EMAIL,
        to:userInfo.email,
        subject: 'There is new image uploaded to our aplication',
        html: `<p>Dear, <b>${userInfo.fullName}</b></p><br/><br/>
        <p>new image has been added</p><br/><br/>
        <p>click the link <a href="http:express.com">Express app</a></p>`,

    }
    transport.sendEmail(emailDescription, (error,info)=>{
        if(error){
            console.log(error)

        }
        console.log('Notification sent successfully',info.response)
    })
}

export {sendEmail, emailNotification} 