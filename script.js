// Questo codice mostra un messaggio quando apri il sito
alert("Benvenuto sul mio primo sito web!");

// Esempio di modifica del contenuto della pagina
document.querySelector("p").textContent = "Ora il mio sito è interattivo!";

// Seleziona il pulsante
const bottone = document.getElementById("btnColore");

// Funzione che cambia il colore dello sfondo a caso
function cambiaColore() {
    const colori = ["#f0f0f0", "#ffcccc", "#ccffcc", "#ccccff", "#ffff99"];
    const coloreCasuale = colori[Math.floor(Math.random() * colori.length)];
    document.body.style.backgroundColor = coloreCasuale;
}

// Aggiungi l’evento clic
bottone.addEventListener("click", cambiaColore);

// Seleziona gli elementi
const inputNome = document.getElementById("nomeUtente");
const bottoneSaluto = document.getElementById("btnSaluto");
const paragrafoSaluto = document.getElementById("saluto");

// Funzione che mostra il saluto
function salutaUtente() {
    const nome = inputNome.value;  // prende ciò che l’utente scrive
    if(nome) {
        paragrafoSaluto.textContent = `Ciao ${nome}, benvenuto sul mio sito!`;
    } else {
        paragrafoSaluto.textContent = "Scrivi il tuo nome prima!";
    }
}

// Aggiungi evento clic
bottoneSaluto.addEventListener("click", salutaUtente);

const formContatto = document.getElementById("formContatto");
const conferma = document.getElementById("conferma");

formContatto.addEventListener("submit", function(event) {
    event.preventDefault(); // impedisce il reload della pagina
    const nome = document.getElementById("nomeContatto").value;
    conferma.textContent = `Grazie ${nome}, il tuo messaggio è stato inviato!`;
    formContatto.reset(); // pulisce il form
});

const btnColoreTitolo = document.getElementById("btnColoreTitolo");
const titolo = document.querySelector("header h1");

btnColoreTitolo.addEventListener("click", function() {
    const colori = ["#ff0000","#00ff00","#0000ff","#ffcc00","#ff00ff"];
    const coloreCasuale = colori[Math.floor(Math.random() * colori.length)];
    titolo.style.color = coloreCasuale;
});