let v = 19;

if (v < 18) {
    console.log("insufficiente");

}else if (v >= 18 && v < 21) {
    console.log("sufficiente");
    
}else if (v >= 21 && v < 24) {
    console.log("buono");
    
}else if (v >= 24 && v < 27) {
    console.log("distinto");
    
}else if (v >= 27 && v <= 29 ) {
    console.log("ottimo");
    
}else if (v == 30) {
    console.log("eccellente");
    
}else {
    console.log("voto non valido");
    
}


let giudizio;

switch (true) {
    case v < 18:
        giudizio = "insufficiente"
        break;
    case v >= 18 && v < 21:
        giudizio = "sufficiente" 
        break;
    case v >= 21 && v < 24:
        giudizio = "buono"
        break;
    case v >= 24 && v <27:
        giudizio = "distinto"
        break;
    case v >=27 && v <=29:
        giudizio = "ottimo"
        break;
    case v == 30:
        giudizio = "eccellente"
        break;                   

    default:
        giudizio = "voto non valido"
        break;
}

console.log(giudizio);
