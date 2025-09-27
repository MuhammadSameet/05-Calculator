const display = document.getElementById("div1")
const liEl = document.querySelectorAll("li")

let = string = ''

liEl.forEach(button => {
    button.addEventListener('click', function (e){
        let userValue = e.target.innerText;


        if (userValue === 'AC') {
            string = ''
            display.innerText = string
        }
        else if (userValue === 'Del') {
            string = string.slice(0, -1)
            display.innerText = string
        }
        else if (userValue === "=") {
            try {
                string = eval(string)
                display.innerText = string
            }
            catch {
                display.innerText = "Value Error"
            }
        } else {
            string += userValue
            display.innerText = string
        }

    })
})