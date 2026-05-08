const nodemailer = require("nodemailer");

const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: "TU_CORREO@gmail.com",
    pass: "TU_PASSWORD_APP"
  }
});

app.post("/send_code", (req, res) => {
  const { email } = req.body;

  const codigo = Math.floor(100000 + Math.random() * 900000).toString();

  // Guardar código en BD (campo token)
  db.query(
    "UPDATE login SET token=? WHERE nombreLogin=?",
    [codigo, email],
    (err) => {
      if (err) return res.json({ success: false });

      // Enviar correo
      transporter.sendMail({
        from: "TU_CORREO@gmail.com",
        to: email,
        subject: "Código de recuperación",
        text: `Tu código es: ${codigo}`
      });

      res.json({ success: true });
    }
  );
});