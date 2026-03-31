let scores = []
function addScore(){
    let input = document.getElementById("scoreInput")
    let value = Number(input.value)
if(value === "" || value < 0 || value > 100){
    alert("Enter a valid score")
    return
}
scores.push(value)
updateScoreList()
input.value = ""
} 
function updateScoreList(){
    let list = document.getElementById("scoreList")
    list.innerHTML = ""
    scores.forEach(score =>{
        let li = document.createElement("li")
        li.textContent = score
        list.appendChild(li)
    })
}
function calculate(){
    if(scores.length === 0){
        alert("Add scores first")
        return
    }
    let exam = Number(document.getElementById("examScore").value)
    let total = scores.reduce((a,b)=>a+b,0)
    let average = total / scores.length
    let highest = Math.max(...scores)
    let lowest = Math.min(...scores)
    let final = (average * 0.6) + (exam * 0.4)
    let grade = ""
    if(final >= 70) grade = "A"
    else if(final >= 60) grade = "B"
    else if(final >= 50) grade = "C"
    else if(final >= 45) grade = "D"
    else grade = "F"
    let feedback = ""
    if(final >= 70) feedback = "Excellent performance"
    else if(final >= 60) feedback = "Good job"
    else if(final >= 50) feedback = "Fair performance"
    else feedback = "Needs improvement"
    let resultDiv = document.getElementById("results")
    resultDiv.innerHTML = `
    Average Score: ${average.toFixed(2)} <br>
    Highest Score: ${highest} <br>
    Lowest Score: ${lowest} <br>
    Final Score: ${final.toFixed(2)} <br>
    Grade: ${grade} <br>
    Feedback: ${feedback}
    `
}