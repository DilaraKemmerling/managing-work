// Verwendet diesen Namen als Browser-Speicherplatz.
const speicherSchluessel = "meine-watchlist";
// Legt drei Beispielserien für den ersten Besuch an.
const beispiele = [{ id: 1, titel: "The Last of Us", status: "Schaue ich gerade" }, { id: 2, titel: "Wednesday", status: "Möchte ich sehen" }, { id: 3, titel: "The Good Place", status: "Habe ich gesehen" }];
// Lädt gespeicherte Serien oder startet mit Beispielen.
let serien = JSON.parse(localStorage.getItem(speicherSchluessel)) || beispiele;
// Verbindet die benötigten HTML-Elemente mit JavaScript.
const formular = document.querySelector("#serien-formular"), titelFeld = document.querySelector("#serien-titel"), statusFeld = document.querySelector("#serien-status"), serienListe = document.querySelector("#serien-liste"), speichernKnopf = document.querySelector("#speichern-knopf");
// Merkt sich, welche Serie gerade bearbeitet wird.
let bearbeiteId = null;
// Speichert alle Serien als JSON im Browser.
function speichern() { localStorage.setItem(speicherSchluessel, JSON.stringify(serien)); }
// Zeichnet alle Serien als Karten.
function anzeigen() {
  // Entfernt die Karten, die gerade angezeigt werden.
  serienListe.replaceChildren();
  // Erstellt eine Karte für jede Serie in der Liste.
  serien.forEach((serie) => {
    // Legt Karte, Titel, Status und Aktionsbereich an.
    const karte = document.createElement("article"), titel = document.createElement("h3"), status = document.createElement("span"), aktionen = document.createElement("div");
    // Setzt Klassen und Texte sicher als Textinhalt.
    karte.className = "serien-karte"; titel.textContent = serie.titel; status.className = "status"; status.textContent = serie.status; aktionen.className = "aktionen";
    // Erstellt den Knopf zum Bearbeiten.
    const bearbeiten = document.createElement("button");
    // Beschriftet den Knopf und lädt Werte ins Formular.
    bearbeiten.textContent = "Bearbeiten"; bearbeiten.addEventListener("click", () => { titelFeld.value = serie.titel; statusFeld.value = serie.status; bearbeiteId = serie.id; speichernKnopf.textContent = "Änderung speichern"; titelFeld.focus(); });
    // Erstellt und beschriftet den Knopf zum Löschen.
    const loeschen = document.createElement("button"); loeschen.textContent = "Löschen"; loeschen.className = "loeschen";
    // Entfernt den Eintrag, speichert und zeichnet die Karten neu.
    loeschen.addEventListener("click", () => { serien = serien.filter((eintrag) => eintrag.id !== serie.id); speichern(); anzeigen(); });
    // Fügt die Knöpfe und Inhalte der Karte hinzu.
    aktionen.append(bearbeiten, loeschen); karte.append(titel, status, aktionen); serienListe.append(karte);
  });
}
// Verarbeitet das Formular zum Hinzufügen und Bearbeiten.
formular.addEventListener("submit", (ereignis) => {
  // Verhindert das Neuladen der Seite.
  ereignis.preventDefault();
  // Baut einen Serien-Eintrag aus den Formularwerten.
  const eintrag = { id: bearbeiteId || Date.now(), titel: titelFeld.value.trim(), status: statusFeld.value };
  // Aktualisiert eine vorhandene Serie oder ergänzt eine neue.
  if (bearbeiteId) serien = serien.map((serie) => serie.id === bearbeiteId ? eintrag : serie); else serien.push(eintrag);
  // Speichert, leert das Formular und beendet den Bearbeitungsmodus.
  speichern(); formular.reset(); bearbeiteId = null; speichernKnopf.textContent = "Zur Watchlist hinzufügen";
  // Zeigt die aktualisierte Serienliste.
  anzeigen();
});
// Zeichnet die vorhandenen Serien direkt beim Start.
anzeigen();
