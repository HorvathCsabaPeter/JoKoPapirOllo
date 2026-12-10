const Rform = document.getElementById("Rform")
const Lform = document.getElementById("Lform")

let jatekosPontja = 0
let gepPontja = 0
let aktualisJatekos = ""

let felhasznalok = [
    { nev: "superadmin", email: "superadmin@admin.hu", nyeresszam: 0 }
]

const nemBetuk = [
    "0", "1", "2", "3", "4", "5", "6", "7", "8", "9",
    " ", ".", ",", ";", ":", "!", "?", "-", "_", "/", "\\", "|",
    "@", "#", "$", "%", "^", "&", "*", "(", ")", "+", "=",
    "[", "]", "{", "}", "<", ">", "'", "\"", "`", "~"
]

document.getElementById("regSubmitBtn").onclick = function () {
    const emailInput = document.getElementById("reg-email")
    const usernameInput = document.getElementById("reg-username")
    const errorEmail = document.getElementById("reg-errorEmail")
    const errorUsername = document.getElementById("reg-errorUsername")
    const submitBtn = document.getElementById("regSubmitBtn")

    const email = emailInput.value.trim()
    const username = usernameInput.value.trim()

    errorEmail.innerText = ""
    errorUsername.innerText = ""
    emailInput.style.border = ""
    usernameInput.style.border = ""

    let hibaVan = false

    const kukacIndex = email.indexOf("@")
    const utolsoPontIndex = email.lastIndexOf(".")

    if (email === "") {
        errorEmail.innerText = "Hiba: Add meg az email címed!"
        emailInput.style.border = "2px solid red"
        hibaVan = true
    } else if (
        kukacIndex < 1 ||
        utolsoPontIndex < kukacIndex + 2 ||
        utolsoPontIndex === email.length - 1
    ) {
        errorEmail.innerText = "Hiba: Nem megfelelő email formátum!"
        emailInput.style.border = "2px solid red"
        hibaVan = true
    }

    let vanTiltottKarakter = false
    for (let i = 0; i < nemBetuk.length; i++) {
        if (username.includes(nemBetuk[i])) {
            vanTiltottKarakter = true
            break
        }
    }

    if (username === "") {
        errorUsername.innerText = "Hiba: Add meg a neved!"
        usernameInput.style.border = "2px solid red"
        hibaVan = true
    } else if (vanTiltottKarakter) {
        errorUsername.innerText = "Hiba: Nem megfelelő felhasználói név"
        usernameInput.style.border = "2px solid red"
        hibaVan = true
    }

    if (!hibaVan) {
        let marRegisztralt = false
        for (let i = 0; i < felhasznalok.length; i++) {
            if (
                felhasznalok[i].email === email ||
                felhasznalok[i].nev === username
            ) {
                marRegisztralt = true
                break
            }
        }

        if (marRegisztralt) {
            errorEmail.innerText = "Már regisztrált!"
            errorUsername.innerText = "Már regisztrált!"
            emailInput.style.border = "2px solid red"
            usernameInput.style.border = "2px solid red"
            hibaVan = true
        }
    }

    if (!hibaVan) {
        felhasznalok.push({ nev: username, email: email, nyeresszam: 0 })
        console.log(felhasznalok)
        aktualisJatekos = username
        submitBtn.style.backgroundColor = "green"
        submitBtn.style.color = "white"
        emailInput.disabled = true
        usernameInput.disabled = true
        submitBtn.innerText = `Fiók létrehozva ${username} néven.`
    }
}

document.getElementById("Rlogin").onclick = function () {
    Lform.style.display = "block"
    Rform.style.display = "none"
}

document.getElementById("Llogin").onclick = function () {
    Lform.style.display = "none"
    Rform.style.display = "block"
}

document.getElementById("logSubmitBtn").onclick = function () {
    const errorEmail = document.getElementById("log-errorEmail")
    const errorUsername = document.getElementById("log-errorUsername")
    const usernameInput = document.getElementById("log-username")
    const emailInput = document.getElementById("log-email")

    const email = emailInput.value.trim()
    const username = usernameInput.value.trim()

    errorEmail.innerText = ""
    errorUsername.innerText = ""
    emailInput.style.border = ""
    usernameInput.style.border = ""

    let talalat = null

    for (let i = 0; i < felhasznalok.length; i++) {
        if (
            felhasznalok[i].nev === username &&
            felhasznalok[i].email === email
        ) {
            talalat = felhasznalok[i]
            break
        }
    }

    if (talalat !== null) {
        aktualisJatekos = talalat.nev
        document.getElementById("nev").innerText = `${aktualisJatekos} Pontja`
        document.getElementById("ghost").style.display = "flex"
        Lform.style.display = "none"
        Rform.style.display = "none"
    } else {
        errorEmail.innerText = "Helytelen email cím vagy felhasználónév!"
        errorUsername.innerText = "Helytelen email cím vagy felhasználónév!"
        emailInput.style.border = "2px solid red"
        usernameInput.style.border = "2px solid red"
    }
}

function Jatek(playerChoice) {
    document.getElementById("ko").style.border = "none"
    document.getElementById("papir").style.border = "none"
    document.getElementById("ollo").style.border = "none"

    document.getElementById("nev").innerText = `${aktualisJatekos} Pontja`

    let lehetosegek = ["ko", "papir", "ollo"]
    let random = Math.floor(Math.random() * 3)
    let computerChoice = lehetosegek[random]

    document.getElementById(playerChoice).style.border = "3px solid lightblue"
    document.getElementById("gep-valasztasa").src = `./Images/${computerChoice}.png`

    if (playerChoice === computerChoice) {
        document.getElementById("eredmeny").innerText = "Döntetlen"
    } else if (
        (computerChoice === "ko" && playerChoice === "ollo") ||
        (computerChoice === "papir" && playerChoice === "ko") ||
        (computerChoice === "ollo" && playerChoice === "papir")
    ) {
        gepPontja++
        document.getElementById("gep-pontja").innerText = gepPontja
        document.getElementById("eredmeny").innerText = "Vesztettél"
    } else {
        jatekosPontja++
        document.getElementById("jatekos-pontja").innerText = jatekosPontja
        document.getElementById("eredmeny").innerText = "Nyertél"
    }

    if (gepPontja === 10 || jatekosPontja === 10) {
        document.getElementById("ko").style.pointerEvents = "none"
        document.getElementById("papir").style.pointerEvents = "none"
        document.getElementById("ollo").style.pointerEvents = "none"

        if (gepPontja === 10) {
            document.getElementById("eredmeny").innerText = "Vesztettél"
        } else {
            document.getElementById("eredmeny").innerText = "Gratulálok Nyertél!"

            for (let i = 0; i < felhasznalok.length; i++) {
                if (felhasznalok[i].nev === aktualisJatekos) {
                    felhasznalok[i].nyeresszam += 1
                    document.getElementById("nyeresek-szama").innerText = `Győzelmek: ${felhasznalok[i].nyeresszam}`
                    console.table(felhasznalok)
                    break
                }
            }
        }
    }
}

function Resi() {
    jatekosPontja = 0
    gepPontja = 0

    document.getElementById("ko").style.border = "none"
    document.getElementById("papir").style.border = "none"
    document.getElementById("ollo").style.border = "none"
    document.getElementById("gep-valasztasa").src = ""

    document.getElementById("jatekos-pontja").innerText = jatekosPontja
    document.getElementById("gep-pontja").innerText = gepPontja
    document.getElementById("eredmeny").innerText = "-------"

    document.getElementById("ko").style.pointerEvents = "auto"
    document.getElementById("papir").style.pointerEvents = "auto"
    document.getElementById("ollo").style.pointerEvents = "auto"
}