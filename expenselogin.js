let username = document.getElementById("username")
let password = document.getElementById("password")
let button = document.getElementById("btn");
let form = document.getElementById("loginForm")


form.addEventListener("submit", function (a) {
    a.preventDefault()

    button.addEventListener("click", () => {
        if (username.value == "krushna" && password.value=="123") {
   window.location.href="expensetracker.html"

        } else {
            alert("Invalid Input")
        }
    })

})