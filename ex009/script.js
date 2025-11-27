let periodo = Number(prompt("Digite o horario"))

if(periodo <=4){
    alert("Periodo da madrugada")
}else if(periodo <12){
    alert("Periodo da manha")
}else if(periodo <=18){
    alert("Periodo da tarde")
}else if (periodo <=23){
    alert("Periodo da noite")
}