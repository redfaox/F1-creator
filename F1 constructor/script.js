const btnF1create = document.getElementById("btnF1create");
const btnF1upgrade = document.getElementById("btnF1upgrade");
const numberF1texte = document.getElementById("numberF1");
const priceF1texte = document.getElementById("priceF1");
let numberF1 = 0;
let creatF1taux = 1;
let price = creatF1taux * 10;

btnF1create.addEventListener("click", () => {
  (numberF1 += creatF1taux), console.log("F1 create ! :", numberF1);
  numberF1texte.innerText = numberF1;
});
btnF1upgrade.addEventListener("click", () => {
  if (numberF1 >= price) {
    (creatF1taux += 1), (numberF1 -= price);
    numberF1texte.innerText = numberF1;
    price = creatF1taux * 10;
    priceF1texte.innerText = price;
    console.log("F1 upgrade ! Nouveau taux :", creatF1taux);
    priceF1texte.innerText = price;
  }
});
