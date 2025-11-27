let altura = parseFloat(prompt("Digite sua altura"))
let peso = parseFloat(prompt("Digite seu peso"))
let imc = peso / (altura * altura)                                                 

if(imc < 18.5){
    alert("Abaixo do peso")
}else if(imc >= 18.6 , imc <= 24.9){
    alert("Peso ideal")
}else if(imc >= 25, imc <=29.9 ){
alert("Sobreobeso")
}if(imc > 30){
    alert("Obesidade")
}