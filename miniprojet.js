const prompt = require("prompt-sync")();

let taxis = [
  { id: 1, position: 5, available: true, timeRemaining: 0, totalRides: 0 },
  { id: 2, position: 12, available: true, timeRemaining: 0, totalRides: 0 },
  { id: 3, position: 20, available: true, timeRemaining: 0, totalRides: 0 }
]

let requests = [
  { reqId: 1, position: 10, duration: 3, time: 0 },
  { reqId: 2, position: 3, duration: 4, time: 2 },
  { reqId: 3, position: 18, duration: 2, time: 4 },
  { reqId: 4, position: 7, duration: 5, time: 5 }
]

let fileAttente = []
let temps = 0
let dureeSimulation = 20 

let nevposition = parseInt(prompt("Entrez la nouvelle position:"))
let nevduration = parseInt(prompt("Entrez la duree:"))
let nevreqid = parseInt(prompt("Quel est le numéro de votre demande ? "))
let nevtime = parseInt(prompt("Entrez le moment de la demande:"))

if (!isNaN(nevposition) && !isNaN(nevduration) && !isNaN(nevreqid) && !isNaN(nevtime)) {
  requests.push({
    reqId: nevreqid,
    position: nevposition,
    duration: nevduration,
    time: nevtime
  });
  console.log(" Demande ajoutee");
} else {
  console.log(" Erreur : Veuillez entrer des valeurs numériques valides")
}


function mettreAJourTaxis() {
  for (let taxi of taxis) {
    if (!taxi.available) {
      taxi.timeRemaining--
      if (taxi.timeRemaining <= 0) {
        taxi.available = true
      }
    }
  }
}

function ajouterDemandesActuelles() {
  for (let req of requests) {
    if (req.time === temps) {
      fileAttente.push(req)
    }
  }
}

function trouverTaxiLePlusProche(positionClient) {
  let taxiLibre = null
  let distanceMin = Infinity

  for (let taxi of taxis) {
    if (taxi.available) {
      let distance = Math.abs(taxi.position - positionClient);
      if (distance < distanceMin) {
        distanceMin = distance
        taxiLibre = taxi
      }
    }
  }

  return taxiLibre
}

function assignerDemandes() {
  for (let i = 0; i < fileAttente.length; i++) {
    let demande = fileAttente[i]
    let taxi = trouverTaxiLePlusProche(demande.position)

    if (taxi) {
      taxi.available = false
      taxi.position = demande.position
      taxi.timeRemaining = demande.duration
      taxi.totalRides++
      fileAttente.splice(i, 1)
      i-- 
    }
  }
}


while (temps < dureeSimulation || fileAttente.length > 0) {
  mettreAJourTaxis()
  ajouterDemandesActuelles()
  assignerDemandes()
  temps++
}
console.log("\n Rapport Final ");
for (let i = 0; i < taxis.length; i++) {
  console.log("Taxi " + taxis[i].id + " → " + taxis[i].totalRides + " trajets, position finale : " + taxis[i].position);
}
console.log(`Demandes non traitées : ${fileAttente.length}`);


