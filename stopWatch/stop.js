const clock = document.querySelector(".clock")
const startBtn = document.getElementById("start-btn")
const stopBtn = document.getElementById("stop-btn")
const restartBtn = document.getElementById("restart-btn")

let timer = null
let isRunnig = false
let startTime = 0
let elapsedTime = 0

function update() {
    const currentTime = Date.now()
    elapsedTime = currentTime - startTime
    let hours = Math.floor(elapsedTime / (1000 * 60 * 60))
    let minutes = Math.floor(elapsedTime / (1000 * 60) % 60)
    let seconds = Math.floor(elapsedTime / 1000 % 60)
    let milliseconds = Math.floor(elapsedTime % 1000 / 10)

    hours = String(hours).padStart(2, '0')
    minutes = String(minutes).padStart(2, '0')
    seconds = String(seconds).padStart(2, '0')
    milliseconds = String(milliseconds).padStart(2, '0')
    clock.textContent = `${hours}:${minutes}:${seconds}:${milliseconds}`
}
startBtn.addEventListener("click", () => {
    if (!isRunnig) {
        startTime = Date.now() - elapsedTime
        timer = setInterval(update, 10)
        isRunnig = true
    }
})


stopBtn.addEventListener("click", () => {
    if (isRunnig) {
        clearInterval(timer)
        elapsedTime = Date.now() - startTime
        isRunnig =false
    }
})

restartBtn.addEventListener("click", () => {
  
clearInterval(timer)
isRunnig = false
startTime = 0
 elapsedTime = 0
 clock.textContent ="00:00:00:00"
})