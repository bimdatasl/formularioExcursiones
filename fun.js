var diccVisitas = {}

function enviarFormulario(){
    alert("SE ESTÁ ENVIANDO EL FORMULARIO")
    alert("Mostrando el evento")

    var formulario = document.getElementById("miFormulario")
    var correo = formulario.correoUPM.value
    alert("CORREO: " + correo)
    alert("REGISTRO PREVIO: "+ JSON.stringify(diccVisitas))
    diccVisitas["correo"] = [correo]
    alert("REGISTRO POSTERIOR" + JSON.stringify(diccVisitas))


    const scriptURL = "https://script.google.com/macros/s/AKfycbzOdk9Mj-xbRukBHQB7NKNyL_wdqXF8F2_HMxlaMTT9XMVeAnHHqTNq14oetEK5aJ8f/exec";

    fetch(scriptURL, {
      method: "POST",
      body: JSON.stringify({ correo }),
      headers: { "Content-Type": "application/json" }
    })
    .then(res => res.json())
    .then(data => {
      alert(data.mensaje);
    })
    .catch(err => {
      console.error(err);
      alert("Error al guardar en la hoja");
    });



}