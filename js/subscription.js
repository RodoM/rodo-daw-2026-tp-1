var validators = {
  nombreCompleto: function(value) {
    var trimmed = value.trim();
    if (trimmed.length <= 6 || !/\S+\s+\S+/.test(trimmed)) {
      return "Debe tener más de 6 letras y al menos un espacio en el medio.";
    }
    return null;
  },
  email: function(value) {
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim())) {
      return "Debe tener un formato de email válido (ej: nombre@ejemplo.com).";
    }
    return null;
  },
  contrasena: function(value) {
    if (value.length < 8 || !/[a-zA-Z]/.test(value) || !/[0-9]/.test(value)) {
      return "Debe tener al menos 8 caracteres con letras y números.";
    }
    return null;
  },
  repetirContrasena: function(value) {
    var contrasena = document.getElementById("contrasena").value;
    if (value.length === 0) {
      return "Debe repetir la contraseña.";
    }
    if (value !== contrasena) {
      return "Las contraseñas no coinciden.";
    }
    return null;
  },
  edad: function(value) {
    var num = Number(value);
    if (value.trim() === "" || isNaN(num) || Math.floor(num) !== num || num < 18) {
      return "Debe ser un número entero mayor o igual a 18.";
    }
    return null;
  },
  telefono: function(value) {
    if (!/^\d{7,}$/.test(value.trim())) {
      return "Debe tener al menos 7 dígitos, sin espacios, guiones ni paréntesis.";
    }
    return null;
  },
  direccion: function(value) {
    var trimmed = value.trim();
    if (trimmed.length < 5 || !/[a-zA-ZáéíóúÁÉÍÓÚñÑ]/.test(trimmed) || !/[0-9]/.test(trimmed) || !/\S+\s+\S+/.test(trimmed)) {
      return "Debe tener al menos 5 caracteres, con letras, números y un espacio.";
    }
    return null;
  },
  ciudad: function(value) {
    if (value.trim().length < 3) {
      return "Debe tener al menos 3 caracteres.";
    }
    return null;
  },
  codigoPostal: function(value) {
    if (value.trim().length < 3) {
      return "Debe tener al menos 3 caracteres.";
    }
    return null;
  },
  dni: function(value) {
    if (!/^\d{7,8}$/.test(value.trim())) {
      return "Debe ser un número de 7 u 8 dígitos.";
    }
    return null;
  }
};

var fieldIds = [
  "nombreCompleto",
  "email",
  "contrasena",
  "repetirContrasena",
  "edad",
  "telefono",
  "direccion",
  "ciudad",
  "codigoPostal",
  "dni"
];

function mostrarError(fieldId, mensaje) {
  var input = document.getElementById(fieldId);
  var errorSpan = document.getElementById("error-" + fieldId);
  errorSpan.textContent = mensaje;
  errorSpan.className = "error-message visible";
  input.className = "input-error";
}

function ocultarError(fieldId) {
  var input = document.getElementById(fieldId);
  var errorSpan = document.getElementById("error-" + fieldId);
  errorSpan.textContent = "";
  errorSpan.className = "error-message";
  input.className = "";
}

function validarCampo(fieldId) {
  var input = document.getElementById(fieldId);
  var validar = validators[fieldId];
  var error = validar(input.value);
  if (error) {
    mostrarError(fieldId, error);
    return false;
  }
  ocultarError(fieldId);
  return true;
}

function agregarEventosCampo(id) {
  var input = document.getElementById(id);
  input.addEventListener("blur", function() {
    validarCampo(id);
  });
  input.addEventListener("focus", function() {
    ocultarError(id);
  });
}

for (var i = 0; i < fieldIds.length; i++) {
  agregarEventosCampo(fieldIds[i]);
}

var inputNombre = document.getElementById("nombreCompleto");
var tituloPrincipal = document.getElementById("form-title");

function actualizarTitulo() {
  var nombre = inputNombre.value.trim().toUpperCase();
  if (nombre.length > 0) {
    tituloPrincipal.textContent = "HOLA " + nombre;
  } else {
    tituloPrincipal.textContent = "HOLA";
  }
}

inputNombre.addEventListener("keydown", function() {
  setTimeout(actualizarTitulo, 0);
});

inputNombre.addEventListener("focus", actualizarTitulo);

var form = document.getElementById("subscription-form");

var labelNames = {
  "nombreCompleto":   "Nombre completo",
  "email":            "Email",
  "contrasena":       "Contraseña",
  "repetirContrasena":"Repetir contraseña",
  "edad":             "Edad",
  "telefono":         "Teléfono",
  "direccion":        "Dirección",
  "ciudad":           "Ciudad",
  "codigoPostal":     "Código postal",
  "dni":              "DNI"
};

form.addEventListener("submit", function(evento) {
  evento.preventDefault();

  var errores = [];

  for (var j = 0; j < fieldIds.length; j++) {
    var id = fieldIds[j];
    var esValido = validarCampo(id);
    if (!esValido) {
      var errorSpan = document.getElementById("error-" + id);
      errores.push(labelNames[id] + ": " + errorSpan.textContent);
    }
  }

  if (errores.length > 0) {
    alert("Se encontraron los siguientes errores:\n\n" + errores.join("\n"));
  } else {
    var resumen =
      "Datos de suscripción:\n\n" +
      "Nombre completo: " + document.getElementById("nombreCompleto").value.trim() + "\n" +
      "Email: "           + document.getElementById("email").value.trim() + "\n" +
      "Edad: "            + document.getElementById("edad").value.trim() + "\n" +
      "Teléfono: "        + document.getElementById("telefono").value.trim() + "\n" +
      "Dirección: "       + document.getElementById("direccion").value.trim() + "\n" +
      "Ciudad: "          + document.getElementById("ciudad").value.trim() + "\n" +
      "Código postal: "   + document.getElementById("codigoPostal").value.trim() + "\n" +
      "DNI: "             + document.getElementById("dni").value.trim();

    alert(resumen);
  }
});
