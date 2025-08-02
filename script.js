function validarLogin(event) {
    event.preventDefault();
  
    const correo = document.getElementById('correo').value;
    const clave = document.getElementById('clave').value;
  
    if (correo === 'admin@larivera.com' && clave === 'admin123') {
      window.location.href = 'admin.html';
    } else {
      alert('Correo o contraseña incorrectos');
    }
  }
  
  function cerrarSesion() {
    window.location.href = 'login.html';
  }

  function validarLogin(event) {
    event.preventDefault();
  
    const correo = document.getElementById('correo').value;
    const clave = document.getElementById('clave').value;
  
    if (correo === 'admin@larivera.com' && clave === 'admin123') {
      window.location.href = 'admin.html';
    } else if (correo === 'cliente@larivera.com' && clave === 'cliente123') {
      window.location.href = 'cliente.html';
    } else {
      alert('Correo o contraseña incorrectos');
    }
  }
  
  function cerrarSesion() {
    window.location.href = 'login.html';
  }
  
  function validarLoginAdmin(event) {
  event.preventDefault();
  const correo = document.getElementById('correo').value;
  const clave = document.getElementById('clave').value;

  if (correo === 'admin@larivera.com' && clave === 'admin123') {
    window.location.href = 'admin.html';
  } else {
    alert('Acceso denegado. Verifica tus credenciales de administrador.');
  }
}

function validarLoginCliente(event) {
  event.preventDefault();
  const correo = document.getElementById('correo').value;
  const clave = document.getElementById('clave').value;

  if (correo === 'cliente@larivera.com' && clave === 'cliente123') {
    window.location.href = 'cliente.html';
  } else {
    alert('Acceso denegado. Verifica tus credenciales de cliente.');
  }
}

function cerrarSesion() {
  window.location.href = 'index.html';
}

  
  