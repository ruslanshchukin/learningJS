function readScores(){
    let score;
    do{
        score = Number(prompt("Hvilken karakter fukk du?(Fra 0-100"))
    }while(Number.isNaN(score) || score < 0 || score > 100);
    return score;
}

function getGrade(score){
    if(score >= 90) return "supert";
    if(score >= 50) return "fint";
    return "du må skrive på nytt";
}

function showResult(score, grade){
    alert(`Karakter: ${score}, hva fikk du: ${grade}`);
}

let again = "ja";

while(again === "ja"){
    const score = readScores();
    const grade = getGrade(score);
    showResult(score, grade);
    again = prompt("Har du igjen elev? (ja eller nei)")
}