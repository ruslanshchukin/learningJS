const tall = Number(prompt("Выбери число от 1-10 и оно умножится"));

if(tall <= 0 || tall > 10){
    console.log("Вы ввели слишком большое число!")
}else{
    for(let i = 1; i <= 10; i++){
        console.log(`${tall} x ${i} = ${tall * i}`)
    }
}

