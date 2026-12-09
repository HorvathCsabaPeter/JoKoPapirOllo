document.getElementById("ko").style.border = "none";
document.getElementById("papir").style.border = "none";
document.getElementById("ollo").style.border = "none";

let jatekosPontja = 0;
let gepPontja = 0;

let aktualisJatekos = "";

const ABC = [
    "a", "á", "b", "c", "d", "e", "é",
    "f", "g", "h", "i", "í", "j", "k", "l",
    "m", "n", "o", "ó", "ö", "ő", "p", "q", "r",
    "s", "t", "u", "ú", "ü", "ű", "v", "w",
    "x", "y", "z"
];


let felhasznalok = [
    { nev: "szuperadmin", email: "superadmin@admin.hu" , nyeresszam: 0}

];


function RegisztMegnyit() {
    document.getElementById("hiba").innerHTML = "";
    document.getElementById("reg-hiba").innerHTML = "";
    document.getElementById("login").style.display = "none";
    document.getElementById("regiszt").style.display = "block";
}


function LoginMegnyit() {
    document.getElementById("reg-hiba").innerHTML = "";
    document.getElementById("regiszt").style.display = "none";
    document.getElementById("login").style.display = "block";
}


function AdatEllenorzes(email, userName) {
    let hibaUzenet = "";
    let kukacHelye = -1;
    let pontHelye = -1;
    let rosszKarakter = false;

    for (let i = 0; i < email.length; i++) {
        if (email[i] == "@") {
            kukacHelye = i;
        }
        if (email[i] == ".") {
            pontHelye = i;
        }
    }

    if (kukacHelye == -1 || pontHelye == -1) {
        hibaUzenet += "Ez nem egy email!<br>";
    } else if (pontHelye < kukacHelye || pontHelye == kukacHelye + 1) {
        hibaUzenet += "Nem jó az email sorrend!<br>";
    }

    if (userName.length < 8 || userName.length > 20) {
        hibaUzenet += "A felhasználónév 8-20 karakter lehet!<br>";
    }

    for (let g = 0; g < userName.length; g++) {
        if (!ABC.includes(userName[g].toLowerCase())) {
            rosszKarakter = true;
        }
    }

    if (rosszKarakter) {
        hibaUzenet += "A felhasználónév karakterei nem megfelelőek! (Csak a magyar ABC betűi használhatók)<br>";
    }

    return hibaUzenet;
}


function Regiszt() {
    let regHibaUzenet = document.getElementById("reg-hiba");

    
    
   let felhasznaloNev = document.getElementById('reg-nev-bekeres').value.trim()

   let felhasznaloEmail = document.getElementById('reg-email').value.trim()

   
   if(felhasznalok.includes(felhasznaloNev )){
     regHibaUzenet.innerHTML = "Ezzel a felhasznaló névvel már regisztráltak"

   }
   else if(felhasznalok.includes(felhasznaloEmail)){
    regHibaUzenet.innerHTML = "Ezzel a E-mail cimmel már regisztráltak"
   }
   else{

    felhasznalok.push({

        nev:felhasznaloNev,
        email:felhasznaloEmail


    }

        
    )
    


    

}
   console.log(felhasznalok)

   return felhasznalok

   
   
    
}


function Check() {
    let email = document.getElementById("email").value.trim();
    let userName = document.getElementById("nev-bekeres").value.trim();
    let hibaElem = document.getElementById("hiba");

    hibaElem.style.color = "red";
    let hibaUzenet = AdatEllenorzes(email, userName);

    if (hibaUzenet != "") {
        hibaElem.innerHTML = hibaUzenet;
        return;
    }

    
    let talalat = false;
    for (let i = 0; i < felhasznalok.length; i++) {
        if (felhasznalok[i].nev == userName && felhasznalok[i].email == email) {
            talalat = true;
           console.log("sikeresen bejelenkezett")
           document.getElementById("reg-hiba").innerHTML = "";
            document.getElementById("regiszt").style.display = "none";
            document.getElementById("login").style.display = "none";
            document.getElementById("ghost").style.display = "unset";

           
            break;
        }
    }

    if (talalat ) {
        hibaElem.innerHTML = "";
        aktualisJatekos = userName;
        document.getElementById("login").style.display = "none";
        document.getElementById("regiszt").style.display = "none";
        document.getElementById("login-regiszt").style.display = "none";

        document.getElementById("ghost").style.display = "block";
        document.getElementById("nev").innerHTML = aktualisJatekos + " Pontja";

        
    } else {
        hibaElem.innerHTML = "Hibás felhasználónév vagy email cím! Ha még nincs fiókod, regisztrálj.";
        
    }
}


function Jatek(playerChoice) {
    document.getElementById("ko").style.border = "none";
    document.getElementById("papir").style.border = "none";
    document.getElementById("ollo").style.border = "none";

    document.getElementById("nev").innerHTML = `${aktualisJatekos} Pontja`;

    let lehetosegek = ["ko", "papir", "ollo"];
    let random = Math.floor(Math.random() * 3);
    let computerChoice = lehetosegek[random];

    if (playerChoice == "ko") {
        document.getElementById("ko").style.border = "3px solid lightblue";
    } else if (playerChoice == "papir") {
        document.getElementById("papir").style.border = "3px solid lightblue";
    } else {
        document.getElementById("ollo").style.border = "3px solid lightblue";
    }

    if (computerChoice == "ko") {
        document.getElementById("gep-valasztasa").src = "./Images/ko.png";
    } else if (computerChoice == "papir") {
        document.getElementById("gep-valasztasa").src = "./Images/papir.png";
    } else {
        document.getElementById("gep-valasztasa").src = "./Images/ollo.png";
    }

    if (playerChoice == computerChoice) {
        document.getElementById("eredmeny").innerHTML = "Döntetlen";
    } else if (
        (computerChoice == "ko" && playerChoice == "ollo") ||
        (computerChoice == "papir" && playerChoice == "ko") ||
        (computerChoice == "ollo" && playerChoice == "papir")
    ) {
        gepPontja++;
        document.getElementById("gep-pontja").innerHTML = gepPontja;
        document.getElementById("eredmeny").innerHTML = "Vesztettél";
    } else {
        jatekosPontja++;
        document.getElementById("jatekos-pontja").innerHTML = jatekosPontja;
        document.getElementById("eredmeny").innerHTML = "Nyertél";
        
    }

    if (gepPontja == 10) {
        document.getElementById("ko").style.pointerEvents = "none";
        document.getElementById("papir").style.pointerEvents = "none";
        document.getElementById("ollo").style.pointerEvents = "none";
        document.getElementById("eredmeny").innerHTML = "Sajnálatosan Vesztettél";
    } else if (jatekosPontja == 10) {
        document.getElementById("ko").style.pointerEvents = "none";
        document.getElementById("papir").style.pointerEvents = "none";
        document.getElementById("ollo").style.pointerEvents = "none";
        document.getElementById("eredmeny").innerHTML = "Gratulálok Nyertél!";
        
    }
}


function Resi() {
   let nyeresSzam
     if (gepPontja == 10) {
        document.getElementById("ko").style.pointerEvents = "none";
        document.getElementById("papir").style.pointerEvents = "none";
        document.getElementById("ollo").style.pointerEvents = "none";
        document.getElementById("eredmeny").innerHTML = "Sajnálatosan Vesztettél";
    } else if (jatekosPontja == 10) {
        document.getElementById("ko").style.pointerEvents = "none";
        document.getElementById("papir").style.pointerEvents = "none";
        document.getElementById("ollo").style.pointerEvents = "none";
        document.getElementById("eredmeny").innerHTML = "Gratulálok Nyertél!";
        nyeresSzam++;
    }




    jatekosPontja = 0;
    gepPontja = 0;
    
   

    document.getElementById("ko").style.border = "none";
    document.getElementById("papir").style.border = "none";
    document.getElementById("ollo").style.border = "none";

    document.getElementById("jatekos-pontja").innerHTML = jatekosPontja;
    document.getElementById("gep-pontja").innerHTML = gepPontja;
    document.getElementById("eredmeny").innerHTML = "-------";

    document.getElementById("ko").style.pointerEvents = "auto";
    document.getElementById("papir").style.pointerEvents = "auto";
    document.getElementById("ollo").style.pointerEvents = "auto";

    

    console.log(nyeresSzam)

}