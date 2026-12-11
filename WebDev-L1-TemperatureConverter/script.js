let InputValue = document.getElementById("valeur");
let error = document.getElementById("erreur");
let selectUp = document.getElementById("entree");
let selectDown = document.getElementById("sortie");
let result = document.getElementById("resultat");
let bouton = document.getElementById("btn");

bouton.addEventListener("click", function(){
 let texte = InputValue.value.trim().replace(",", ".");
 let valeur = Number(texte);

 if(texte === "" || !Number.isFinite(valeur)){
    error.textContent = "Veuillez saisir une valeur de température valide.";
    result.textContent = "Résultat: --";
    return;
 }

 if(!selectUp.value || !selectDown.value){
    error.textContent = "Veuillez choisir les unités de conversion.";
    result.textContent = "Résultat: --";
    return;
 }

 const limites = { C: -273.15, F: -459.67, K: 0 };
 if(valeur < limites[selectUp.value]){
    error.textContent = "Cette température est inférieure au zéro absolu (-273,15 °C, -459,67 °F ou 0 K).";
    result.textContent = "Résultat: --";
    return;
 }

 let celcius;
 if(selectUp.value === "C"){
    celcius = valeur;
 }
 if(selectUp.value === "F"){
    celcius = (valeur - 32)* 5/9;
 }
 if(selectUp.value === "K"){
    celcius = valeur - 273.15;
 }

 error.textContent = "";
 let final;
 if(selectDown.value === "C"){
    final = celcius;
 }
 else if(selectDown.value === "F"){
    final = (celcius *9/5) + 32;
 }
 else if(selectDown.value === "K"){
    final = celcius + 273.15;
 }

 result.textContent = "Résultat: " + final.toFixed(2) + " " + selectDown.value;
});

