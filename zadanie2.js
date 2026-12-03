const kont = document.getElementById('kontener');

kont.textContent = "ZMIENNE";

let a=5, b=7, c=3;

kont.innerHTML += "<br>Suma liczb " + a + ", " + b + ", " + c + " równa się " + (a+b+c);

kont.innerHTML += "<br><br>Średnia liczb " + a + ", " + b + ", " + c + " równa się " + (a+b+c)/3;




let d=10, e=5;

kont.innerHTML += "<br><br>Suma liczb " + d + ", " + e + " równa się " + (d+e);
kont.innerHTML += "<br>Różnica liczb " + d + ", " + e + " równa się " + (d-e);
kont.innerHTML += "<br>Iloczyn liczb " + d + ", " + e + " równa się " + (d*e);


let f=16;
kont.innerHTML += "<br><br>Pierwiastek liczby " + f + " równa się " + Math.sqrt(f);


const bok=5;
kont.innerHTML += "<br><br>Pole kwadratu o długości boku " + bok + " równa się " + (bok*bok);


a=5, b=10;
const wysokosc=20;
const pole_podstawy=a*b;
const pole_1_boku=a*wysokosc;
const pole_2_boku=b*wysokosc;
const pole=(pole_podstawy+pole_1_boku+pole_2_boku)*2;
kont.innerHTML += "<br><br>Pole prostopadłościanu, którego długości boków wynoszą " + a + ", " + b + ", " + wysokosc + " wynosi " + pole;


const promien=20;
//pole pi r 2 i obwód 2 pi r
const pole_kola = Math.PI * Math.pow(promien, 2); //Math.pow = potęga
const obwod_kola = 2 * Math.PI * promien;

kont.innerHTML += "<br><br>Pole koła o promieniu " + promien + " wynosi " + Math.round(pole_kola*100)/100;
kont.innerHTML += "<br>Obwód koła o promieniu " + promien + " wynosi " + obwod_kola.toFixed(2);


const cena_benz = 7;
const odleglosc = 360;
const spalanie = 8;
const koszt = odleglosc/100 * spalanie * cena_benz;

kont.innerHTML += "<br><br>Koszt przejazdu 360km przy spalaniu 8 litrów i cenia 7zł za litr wynosi " + koszt.toFixed(2) + "zł";


// 9 to jest to samo


// 10
const kwota = 100;
const oprocentowanie = 0.08;
const podatek = 0.19;
const zysk_brutto = kwota * oprocentowanie;
const zysk = zysk_brutto - (zysk_brutto * podatek);
//               8                8*19%

kont.innerHTML += "<br><br>Zysk z inwestycji 100zł, oprocentowaniu 8% rocznie, z uwzględnieniem podatku Belki wynosi " + zysk.toFixed(2) + "zł";