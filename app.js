



function colorGen() {
    let ead = document.getElementById("heading")
    let red = Math.floor(Math.random() * 256)
    let green = Math.floor(Math.random() * 256)
    let blue = Math.floor(Math.random() * 256)

    let color = document.body.style.backgroundColor = "rgba(" + red + "," + green + "," + blue + ")";
    ead.innerHTML = `The color is ${color}`

}