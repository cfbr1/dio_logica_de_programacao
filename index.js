//O nome e xp devem ser substituídos na variável, para que a verificação de nível seja realizada.

let nome = "Jorge"
let xp = 0
let nivel = ["Ferro", "Bronze", "Prata", "Ouro", "Platina", "Ascendente", "Imortal", "Radiante"]
let msg = ("O Herói de nome " + (nome) + " está no nível de ")

if (xp <= 1000) {
    console.log(msg + nivel[0])
} else if (xp >= 1001 && xp <= 2000){
    console.log(msg + nivel[1])
} else if (xp >= 2001 && xp <= 5000){
    console.log(msg + nivel[2])
} else if (xp >= 5001 && xp <= 7000){
    console.log(msg + nivel[3])
} else if (xp >= 7001 && xp <= 8000){
    console.log(msg + nivel[4])
} else if (xp >= 8001 && xp <= 9000){
    console.log(msg + nivel[5])
} else if (xp > 9001 && xp <= 10000){
    console.log(msg + nivel[6])
} else 
    console.log(msg + nivel[7])
