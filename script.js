let btn = document.getElementById("toggle");
const body = document.body;

const savedTheme = localStorage.getItem("theme");
if (savedTheme === "dark") {
    body.style.backgroundColor = "black";
    body.style.color = "white";

}

btn.addEventListener("click", () => {
    if (body.style.backgroundColor === "black") {
        body.style.backgroundColor = "white";
        body.style.color = "black";
        localStorage.setItem("theme", "light");

    }
    else {
        body.style.backgroundColor = "black";
        body.style.color = "white";
        localStorage.setItem("theme", "dark");

    }
})
