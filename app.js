
const gun = prompt ("gun")

if (gun ==1){
    console.log("bazar ertesi");
}else if (gun==2){
    console.log("cersenbe axsami");
}else if (gun==3){
    console.log(" cersenbe");
}else if (gun==4){
    console.log(" cume axsami");
}else if (gun==5){
    console.log("cume");
}else if (gun==6){
    console.log(" senbe");
}else if (gun==7){
    console.log(" bazar");
}else {
    console.log("yanlıs daxil etdiniz");
}



const aylar =prompt ("aylar");

if(aylar == 1){
    console.log("yanvar");
}else if (aylar == 2){
    console.log("fevral");
}else if (aylar == 3){
    console.log("mart");
}else if (aylar == 4){
    console.log("aprel");
}else if (aylar == 5){
    console.log("may");
}else if (aylar == 6){
    console.log("iyun");
}else if (aylar == 7){
    console.log("iyul");
}else if (aylar == 8){
    console.log("avqust");
}else if (aylar == 9){
    console.log("sentyabr");
}else if (aylar == 10){
    console.log("oktyabr");
}else if (aylar == 11){
    console.log("noyabr");
}else if (aylar == 12){
    console.log("dekabr");
}else {
    console.log("yanlıs daxil etdiniz");
}



const gender =prompt ("cinsinizi daxil edin");

if(gender === "kişi" || gender === "kisi"){
    console.log("siz kişi cinsindensiniz");
} else if (gender === "qadin" || gender  === "qadın"){
    console.log("siz qadin cinsindensiniz");
} else  {
    console.log("yanlıs daxil etdiniz");
} 



const ad =prompt("adinizi daxil edin");
const genderr =prompt("cinsinizi daxil edin");
const yas =prompt("yasinizi daxil edin");

if (gender === "kisi" || gender === "qadin" && yas >= 18){
    console.log( ad + " partiye xos geldiniz");
}else if (yas < 18 ){
    console.log( ad + " 18 yasindan kiciksiniz partiya gele bilmezsiniz ");
} else {
    console.log("yanlıs daxil etdiniz");
}


const yass = parseInt(prompt("yasinizi daxil edin"), 10);

if(yas > 6 && yas < 65 ){
    console.log("endirimli bilet");
} else  {
    console.log ("tam qiymet");
}



const username =prompt("username daxil edin");
const password =prompt("password daxil edin");

if (username === "admin" && password === "1234"){
    console.log(" Giris ugurludur");
} else {
    console.log("yanlıs daxil etdiniz");
}


const bal =prompt("bal daxil edin");

if (bal >= 90){
    console.log("əla");
} else if (bal >=  70){
    console.log("yaxsi");
}else if  (bal >= 50){
    console.log("kafi");
}else {
    console.log("zeif");
}


const a =parseInt(prompt("birinci daxil edin"));
const b =parseInt(prompt("ikinci daxil edin"));
const c =parseInt(prompt("ucuncu daxil edin"));

if (a===b && a===c && b===c){
    console.log("beraber");
} else if (a>= b && a>= c){
    console.log(" en boyuk eded" + a);
} else if (b>= a && b>= c){
    console.log(" en boyuk eded" + b);
}else {
    console.log(" en boyuk eded" + c);
}


const eded =parseInt(prompt("eded daxil edin"));

if(eded >= 0 && eded <=10){
    console.log("0-10 araliqdadir")
}else {
    console.log("araliqda deyil");
}


const ball=parseInt(prompt("ball daxil edin"));

if (ball >= 50 && ball <= 100){
    console.log("gectiniz");
}else if( ball >= 0 && ball < 50){
    console.log("kesildin");
} else{
    console.log("yanlıs daxil etdiniz");
}

const degree = parseInt(prompt("derece daxil edin"));

if (degree > 25){
    console.log("isti");
} else if (degree <= 25){
    console.log("serin hava")
} else {
    console.log("yanlıs daxil etdiniz");
}

const number = parseInt(prompt("eded daxil edin"));

if (number>0){
    console.log("musbet eded");
} else if (number < 0){
    console.log("menfi eded");
} else {
    console.log("sifir");
}

const qiymet = parseInt(prompt("qiymet daxil edin"));
const valyuta = prompt("valyuta daxil edin");
const kvadrat = parseInt(prompt("kvadrat daxil edin"));
 
if (kvadrat > 2000 && qiymet === 99999 && valyuta=== "azn"){
    console.log("evi aliram");
} else {
    console.log("evi almiram");
}