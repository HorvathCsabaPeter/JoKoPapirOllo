document.getElementById("ko").style.border = "none";
document.getElementById("papir").style.border = "none";
document.getElementById("ollo").style.border = "none";

let jatekosPontja = 0;
let gepPontja = 0;
let nyeresSzam = 0;

const ABC = [
    "a", "á", "b", "c", "d", "e", "é",
    "f", "g", "h", "i", "í", "j", "k", "l",
    "m", "n", "o", "ó", "ö", "ő", "p", "q", "r",
    "s", "t", "u", "ú", "ü", "ű", "v", "w",
    "x", "y", "z"
]

let felhasznalo= ["szuperadmin", "superadmin@admin.hu"]


function Regiszt(){

    document.getElementById('login').style.display = "none"
    document.getElementById('regiszt').style.display = "unset"
    
    let hibaUzenet = "";
    let email = document.getElementById("email").value.trim();

    let userName = document.getElementById("nev-bekeres").value.trim();

    let kukacHelye = -1;
    let pontHelye = -1;
    let magyarAbeceBetu = false;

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
            magyarAbeceBetu = true;
        }
    }

    if (magyarAbeceBetu) {
        hibaUzenet += "A felhasználónév karakterei nem megfelelőek!<br>";
    }

    document.getElementById("hiba").innerHTML = hibaUzenet;

    if (hibaUzenet == "") {
        
        let email= document.getElementById('email').value 
        let felhasznaloNev = document.getElementById('nev-bekeres').value

        felhasznalo += felhasznaloNev
        felhasznalo += email 
    
    
            
    }

    
    

}





function Check() {
    try {
        let hibaUzenet = "";
        let email = document.getElementById("email").value.trim();

        let userName = document.getElementById("nev-bekeres").value.trim();

        let kukacHelye = -1;
        let pontHelye = -1;
        let magyarAbeceBetu = false;

        for (let i = 0; i < email.length; i++) {
            if (email[i] == "@") {
                kukacHelye = i;
            }
            if (email[i] == ".") {
                pontHelye = i;
            }
        }

        if (kukacHelye == -1 || pontHelye == -1) {
            throw "Ez nem egy email!<br>";
        } else if (pontHelye < kukacHelye || pontHelye == kukacHelye + 1) {
            hibaUzenet += "Nem jó az email sorrend!<br>";
        }

        if (userName.length < 8 || userName.length > 20) {
            hibaUzenet += "A felhasználónév 8-20 karakter lehet!<br>";
        }

        for (let g = 0; g < userName.length; g++) {
            if (!ABC.includes(userName[g].toLowerCase())) {
                magyarAbeceBetu = true;
            }
        }

        if (magyarAbeceBetu) {
            hibaUzenet += "A felhasználónév karakterei nem megfelelőek!<br>";
        }

        document.getElementById("hiba").innerHTML = hibaUzenet;

        if (hibaUzenet == "") {
            document.getElementById("regisz").style.display = "none";
            document.getElementById("ghost").style.display = "unset";
            document.getElementById("nev").innerHTML = userName + " Pontja";
        }
        } catch (error) {
            message.innerHTML = "Error: " + err + ".";
        }
        
}


function Jatek(playerChoice) {
    let nev =   document.getElementById("nev-bekeres").value;

    document.getElementById("regisz").style.display = "none"

    document.getElementById('ghost').style.display = "unset"
   
    document.getElementById("ko").style.border = "none";
    document.getElementById("papir").style.border = "none";
    document.getElementById("ollo").style.border = "none";

    document.getElementById("nev").innerHTML = `${nev} Pontja`;

    let lehetosegek = ["ko", "papir", "ollo"];
    let random = Math.floor(Math.random() * 3);
    let computerChoice = lehetosegek[random];

    console.log(nev + ": " + playerChoice);
    console.log("Gép választása: " + computerChoice);

    
    if (playerChoice == "ko") {
        document.getElementById("ko").style.border = "3px solid lightblue";
    } 
    else if (playerChoice == "papir") {
        document.getElementById("papir").style.border = "3px solid lightblue";
    } 
    else {
    
        document.getElementById("ollo").style.border = "3px solid lightblue";
    }

    
    if (computerChoice == "ko") {
        document.getElementById("gep-valasztasa").src = "img/ko.png";
    } else if (computerChoice == "papir") {
        document.getElementById("gep-valasztasa").src = "img/papir.png";
    } else {
        document.getElementById("gep-valasztasa").src = "img/ollo.png";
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
        nyeresSzam++;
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
        nyeresSzam++;
    }

    
     
}

function Resi() {
    jatekosPontja = 0;
    gepPontja = 0;
    nyeresSzam = 0;

    document.getElementById("ko").style.border = "none";
    document.getElementById("papir").style.border = "none";
    document.getElementById("ollo").style.border = "none";

    document.getElementById("jatekos-pontja").innerHTML = jatekosPontja;
    document.getElementById("gep-pontja").innerHTML = gepPontja;
   
    document.getElementById("ko").style.pointerEvents = "auto";
    document.getElementById("papir").style.pointerEvents = "auto";
    document.getElementById("ollo").style.pointerEvents = "auto";

    document.getElementById("regisz").style.display = "unset"

    document.getElementById('ghost').style.display = "none"

}