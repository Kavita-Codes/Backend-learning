import nodemailer from 'nodemailer';

const transporter = nodemailer.createTransport({
  service: 'gmail',
  auth: {
    type:'OAuth2',
   user:process.env.GOOGLE_USER,
   clientSecret:process.env.GOOGLE_CLIENT_SECRET,
   clientId:process.env.GOOGLE_CLIENT_ID,
   refreshToken:process.env.GOOGLE_REFRESH_TOKEN
  }
});

transporter.verify()  //transporter ka main kaam hota hai web server and smtp serevr ke bich connection perform akrwna
.then(() => {
  console.log('Server is ready to send emails');
})
.catch((err)=>{
  console.log(err);
})

export async function sendEmail(to, subject,html, text) {
  const mailOptions = {
    from: process.env.GOOGLE_USER,
    to,
    subject,
    html,
    text
  };

   const details = await transporter.sendMail(mailOptions);
   console.log("Email sent: ", details);

}