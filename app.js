let i1 = document.querySelector(".i1")
let i2 = document.querySelector(".i2")
let b1 = document.querySelector(".b1")
let b2 = document.querySelector(".b2")
let b3 = document.querySelector(".b3")
let btn1 = document.querySelector(".btn1")
let btn2 = document.querySelector(".btn2")
let btn3 = document.querySelector(".btn3")

console.log(i1)
console.log(i2)
console.log(b1)
console.log(b2)
console.log(b3)
console.log(btn1)
console.log(btn2)
console.log(btn3)

let son1 = 100;
b3.addEventListener("click", function () {
    son1 = son1 + 50
    i1.style.left = son1 + "px"
})

b2.addEventListener("click", function () {
    son1 = son1 - 50
    i1.style.left = son1 + "px"
})

document.addEventListener("keyup", function (event) {
    if(event.key == "d") {
        son1 = son1 + 50
        i1.style.left = son1 + "px"
    }

    else if(event.key == "a") {
        son1 = son1 - 50
        i1.style.left = son1 + "px"
    }
})
let son2 = 100;
btn3.addEventListener("click", function () {
    son2 = son2 + 50
    i2.style.left = son2 + "px"
})

btn2.addEventListener("click", function () {
    son2 = son2 - 50
    i2.style.left = son2 + "px"
})

document.addEventListener("keyup", function (event) {
    if(event.key == "ArrowLeft") {
        son2 = son2 - 50
        i2.style.left = son2 + "px"
    }

    else if(event.key == "ArrowRight") {
        son2 = son2 + 50
        i2.style.left = son2 + "px"
    }
})