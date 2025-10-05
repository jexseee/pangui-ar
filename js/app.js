// Solicitar permiso de cámara y mostrar estado
async function pedirPermisoCamara() {
  const status = document.getElementById('status');
  try {
    await navigator.mediaDevices.getUserMedia({ video: true });
    status.textContent = "✅ Cámara activa — apunta al marcador para ver a Pangui.";
  } catch (e) {
    status.textContent = "🚫 Permiso de cámara denegado.";
  }
}

// Textos informativos (puedes ampliar)
const mensajes = [
  "¡Hola! Soy Pangui, tu guía ante sismos.",
  "Durante un sismo: agáchate, cúbrete y afírmate.",
  "Evita las ventanas y objetos que puedan caer.",
  "Cuando termine el movimiento, evacúa con calma siguiendo las rutas seguras."
];

let indiceMensaje = 0;
const textoAR = document.getElementById('panguiText');
const vozBtn = document.getElementById('voiceBtn');
const marker = document.getElementById('panguiMarker');

// Mostrar texto secuencialmente
function siguienteMensaje() {
  textoAR.setAttribute('text', `value: ${mensajes[indiceMensaje]}; align: center; width: 3; color: #fff; wrapCount: 40;`);
  hablar(mensajes[indiceMensaje]);
  indiceMensaje = (indiceMensaje + 1) % mensajes.length;
}

// Text-to-Speech
function hablar(texto) {
  if (!('speechSynthesis' in window)) return;
  const utter = new SpeechSynthesisUtterance(texto);
  utter.lang = "es-CL";
  utter.rate = 1.0;
  speechSynthesis.speak(utter);
}

vozBtn.addEventListener('click', () => {
  hablar("Consejos rápidos ante sismos. " + mensajes.join(". "));
});

// Detectar marcador
marker.addEventListener('markerFound', () => {
  siguienteMensaje();
});

marker.addEventListener('markerLost', () => {
  const textoAR = document.getElementById('panguiText');
  textoAR.setAttribute('text', 'value: Pangui no visible. Coloca el marcador frente a la cámara.; align: center; width: 2.5; color: #f55;');
});

window.onload = pedirPermisoCamara;

