const nodemailer = require("nodemailer")

const mailSender = async (title, body) => {
  try {
    let transporter = nodemailer.createTransport({
      host: "smtp.gmail.com",
      auth: {
        user: "mfk10786@gmail.com",
        pass: "yjnppcaxstnlreao",
      },
      secure: false,
    })

    let info = await transporter.sendMail({
      from: `"Portfolio Assistant" <mfk10786@gmail.com>`, // sender address
      to: `mohdfarhan10786@gmail.com`, // list of receivers
      subject: `${title}`, // Subject line
      html: `${body}`, // html body
    })
    console.log(info.response)
    return info
  } catch (error) {
    console.log(error.message)
    return error.message
  }
}

module.exports = mailSender
