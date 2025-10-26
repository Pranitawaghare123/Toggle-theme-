
function change() {
    let div = document.querySelector("div")
    console.log("button is clicked")
    let theme = localStorage.getItem("theme")
    if (theme == null) {
        div.classList.add("dark")
        localStorage.setItem("theme", "dark")
    }
    else if (theme == "dark") {
        div.classList.remove("dark")
        div.classList.add("light")
        localStorage.setItem("theme", "light")

    }
    else if (theme == "light") {
        div.classList.remove("light")
        div.classList.add("dark")
        localStorage.setItem("theme", "dark")

    }
}

window.onload=() => {
    let theme = localStorage.getItem("theme")
    console.log(theme)
    let div = document.querySelector("div")
    div.classList.add(theme)
}