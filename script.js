function Auto(rok, przebieg, cena_wyjsciowa) {
    this.rok = rok;
    this.przebieg = przebieg;
    this.cena_wyjsciowa = cena_wyjsciowa;
    this.cena_koncowa = cena_wyjsciowa;
}

Auto.prototype.zwiekszCeneWyjsciowa = function() {
    this.cena_wyjsciowa += 1000;
    this.cena_koncowa += 1000;
}

Auto.prototype.obnizZaWiek = function() {
    let wiek = new Date().getFullYear() - this.rok;
    this.cena_koncowa -= wiek * 1000;
    if (this.cena_koncowa < 0) this.cena_koncowa = 0;
}

Auto.prototype.obnizZaPrzebieg = function() {
    let ilosc = Math.floor(this.przebieg / 100000);
    this.cena_koncowa -= ilosc * 10000;
    if (this.cena_koncowa < 0) this.cena_koncowa = 0;
}

Auto.prototype.dodajPrzebiegIRok = function(dodatkowyPrzebieg, nowyRok) {
    this.przebieg += dodatkowyPrzebieg;
    this.rok = nowyRok;
    this.obnizZaWiek();
    this.obnizZaPrzebieg();
}

let tablica = [];

function dopiszDoTablicy(auto) {
    if (auto.cena_koncowa > 10000) {
        tablica.push(auto);
    }
}

function zwiekszRok() {
    for (let i = 0; i < tablica.length; i++) {
        tablica[i].rok += 1;
    }
}

// ##########################################################################################################################################

function Ocena(przedmiot, wartosc) {
    this.przedmiot = przedmiot;
    this.wartosc = wartosc;
}

class Student {
    constructor(imie, nazwisko) {
        this.imie = imie;
        this.nazwisko = nazwisko;
        this.tablicaOcen = [];
        this.srednia = 0;
    }

    hello() {
        return "Witaj " + this.imie + " " + this.nazwisko + ", Twoja średnia ocen to: " + this.srednia.toFixed(1) + ".";
    }

    przeliczSrednia() {
        if (this.tablicaOcen.length === 0) {
            this.srednia = 0;
            return;
        }
        let suma = 0;
        for (let i = 0; i < this.tablicaOcen.length; i++) {
            suma += this.tablicaOcen[i].wartosc;
        }
        this.srednia = suma / this.tablicaOcen.length;
    }

    set oceny(ocena) {
        if (ocena instanceof Ocena) {
            this.tablicaOcen.push(ocena);
            this.przeliczSrednia();
        }
    }

    get oceny() {
        if (this.tablicaOcen.length === 0) {
            return "Brak ocen.";
        }
        let tekst = "";
        for (let i = 0; i < this.tablicaOcen.length; i++) {
            let o = this.tablicaOcen[i];
            tekst += "Przedmiot: " + o.przedmiot + " - ocena " + o.wartosc + ". ";
        }
        return tekst.trim();
    }
}