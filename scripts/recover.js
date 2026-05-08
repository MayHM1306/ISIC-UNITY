const sendCode = async () => {
  // 🔍 Validar email
  if (!email || email.trim() === "") {
    alert("Ingresa tu correo electrónico");
    return;
  }

  const emailLimpio = email.trim();

  // 🧪 Ver qué se está enviando
  console.log("EMAIL QUE ENVÍO:", emailLimpio);
  alert("EMAIL: " + emailLimpio); // 👈 para depuración visual

  try {
    const res = await fetch("http://192.168.1.68/web_sistema_login_8A/api/send_code.php", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        email: emailLimpio,
      }),
    });

    const text = await res.text(); // 👈 primero como texto
    console.log("RESPUESTA CRUDA:", text);

    const data = JSON.parse(text); // 👈 luego lo convertimos

    console.log("RESPUESTA JSON:", data);

    if (data.success) {
      alert("Código enviado correctamente");
    } else {
      alert("Error al enviar código");
    }

  } catch (error) {
    console.error("ERROR:", error);
    alert("Error de conexión con el servidor");
  }
};