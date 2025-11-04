exports.template = (
    fullname,
    email,
    subject,
    message
) => {
    return `<!DOCTYPE html>
  <html>
  
  <head>
      <meta charset="UTF-8">
      <title>Contact Form Confirmation</title>
      <style>
          body {
              background-color: #ffffff;
              font-family: Arial, sans-serif;
              font-size: 16px;
              line-height: 1.4;
              color: #333333;
              margin: 0;
              padding: 0;
          }
  
  
          .container {
              max-width: 600px;
              margin: 0 auto;
              padding: 20px;
              text-align: center;
          }
  
          .message {
              font-size: 18px;
              font-weight: bold;
              margin-bottom: 20px;
          }
  
          .body {
              font-size: 16px;
              margin-bottom: 20px;
            }
  
      </style>
  
  </head>
  
  <body>
      <div class="container">
          <div class="body">
              <p>Dear Mohd Konain,</p>
              <p>${fullname} has visited your Portolio Website.
              </p>
              <p>His email is: ${email}</p>
              <p>His Subject for visiting your profile: ${subject}</p>
              <p class="message" >Message: ${message}</p>
          </div>
  </body>
  
  </html>`
}