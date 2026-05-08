const handleRecover = async () => {
  if (password !== confirmPassword) {
    alert("Las contraseñas no coinciden");
    return;
  }

  const res = await fetch("http://192.168.1.68/web_sistema_login_8A/api/send_code.php", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      email,
      codigo,
      password,
    }),
  });

  const data = await res.json();

  if (data.success) {
    alert("Contraseña actualizada");
  } else {
    alert("Código incorrecto");
  }
};