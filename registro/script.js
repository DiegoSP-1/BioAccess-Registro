let video = document.getElementById("video")
let stream
let fotos = []

async function iniciarCamara() {
    stream = await navigator.mediaDevices.getUserMedia({ video: true })
    video.srcObject = stream
}

function capturarRostros() {

    const estado = document.getElementById("estado")
    estado.innerText = "Capturando rostros... gira la cabeza"

    fotos = []

    let contador = 0

    const intervalo = setInterval(() => {

        let canvas = document.createElement("canvas")
        canvas.width = video.videoWidth
        canvas.height = video.videoHeight

        let ctx = canvas.getContext("2d")
        ctx.drawImage(video, 0, 0)

        let imagen = canvas.toDataURL("image/jpeg")

        fotos.push(imagen)

        contador++

        if (contador >= 10) {
            clearInterval(intervalo)
            estado.innerText = "Captura completa ✅"
        }

    }, 700) // cada 0.7 segundos
}

document.getElementById("formRegistro").addEventListener("submit", async (e) => {

    e.preventDefault()

    const nombre = document.getElementById("nombre").value
    const matricula = document.getElementById("matricula").value
    const correo = document.getElementById("correo").value

    const response = await fetch("http://127.0.0.1:8001/registro", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({
            nombre,
            matricula,
            correo,
            fotos
        })
    })

    const data = await response.json()

    alert("Usuario registrado correctamente")

})