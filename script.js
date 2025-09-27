function calcularPromedio() {
  let notas = [];
  for (let i = 1; i <= 5; i++) {
    let valor = parseFloat(document.getElementById("nota" + i).value);
    if (isNaN(valor) || valor < 0 || valor > 100) {
      alert("Por favor ingresa notas válidas entre 0 y 100.");
      return;
    }
    notas.push(valor);
  }
  
  let suma = notas.reduce((a, b) => a + b, 0);
  let promedio = suma / notas.length;

  document.getElementById("resultado").innerText =
    "El promedio de las notas es: " + promedio.toFixed(2);

  mostrarNotificacion("¡Promedio calculado y guardado!");
}

function mostrarNotificacion(mensaje) {
  let noti = document.createElement("div");
  noti.innerText = mensaje;
  noti.style.position = "fixed";
  noti.style.bottom = "30px";
  noti.style.right = "30px";
  noti.style.background = "#2d6cdf";
  noti.style.color = "#fff";
  noti.style.padding = "12px 24px";
  noti.style.borderRadius = "8px";
  noti.style.boxShadow = "0 2px 8px rgba(0,0,0,0.15)";
  noti.style.fontWeight = "bold";
  noti.style.zIndex = "9999";
  document.body.appendChild(noti);

  setTimeout(() => {
    noti.remove();
  }, 2000);
}