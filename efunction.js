function negrita (texto) {
  return "<b>" + texto + "</b>";
}

function cursiva (texto) {
  return "<i>" + texto + "</i>";
}

function subrayado (texto) {
  return "<u>" + texto + "</u>";
}

function limpiar (texto) {
  return texto.replace(/<[^>]*>/g, "");
}

let textarea = document.getElementById("text");

textarea.addEventListener("select", () => {
    let start = textarea.selectionStart;
    let end = textarea.selectionEnd;
    let seleccionado = textarea.value.substring(start, end);
    
    if (seleccionado.length > 0) {
        console.log("Texto seleccionado en textarea:", seleccionado);
    }
});