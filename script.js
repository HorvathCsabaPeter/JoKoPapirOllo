
const valasztasok = ["ko" , "papir", "ollo"]

const restartButton = document.getElementById('indito');

let playerEredmeny = 0
let gepEredmeny = 0


 

function Jatek(playerChoice){
    const computerChoice = valasztasok[Math.floor(Math.random() * 3)]
   
    console.log("Jatékos: " + playerChoice)
    console.log("Gép: " + computerChoice)

    if(computerChoice === playerChoice){
        document.getElementById('eredmeny').innerHTML = "Döntetlen"
        console.log("Döntetlen")
         console.log("  ")

    }
    else if(computerChoice === "ko" && playerChoice === "ollo"  ||
        computerChoice === "papir" && playerChoice === "ko" ||
        computerChoice === "ollo" && playerChoice === "papir")
        {

             document.getElementById('eredmeny').innerHTML = "Vesztettél"
             gepEredmeny++
             document.getElementById('computerPointK').innerHTML = gepEredmeny
             console.log("Vesztettél")
             console.log("  ")

             if(gepEredmeny === 10){
                  document.getElementById('eredmeny').innerHTML = "Sajnálom vesztettél"

                document.getElementById('ko').style.pointerEvents = 'none';
                document.getElementById('papir').style.pointerEvents = 'none';
                document.getElementById('ollo').style.pointerEvents = 'none';
                document.getElementById('indito').style.display = "flex"
                    

             }
             else if(playerEredmeny === 10){
                document.getElementById('eredmeny').innerHTML = "Gratulálok győztél"
                 document.getElementById('ko').style.pointerEvents = 'none';
                document.getElementById('papir').style.pointerEvents = 'none';
                document.getElementById('ollo').style.pointerEvents = 'none';
                 document.getElementById('indito').style.display = "flex"
             }
            }

    
        
    else if(computerChoice === "ko" && playerChoice === "papir" ||
        computerChoice === "papir" && playerChoice === "ollo"   ||
        computerChoice === "ollo"  && playerChoice === "ko")
        {
            document.getElementById('eredmeny').innerHTML = "Nyertél"
            playerEredmeny++
            document.getElementById('userPointK').innerHTML = playerEredmeny
            console.log("Nyertél")
            console.log("   ")

            if(playerEredmeny === 10){
                document.getElementById('eredmeny').innerHTML = "Gratulálok győztél"
                 document.getElementById('ko').style.pointerEvents = 'none';
                document.getElementById('papir').style.pointerEvents = 'none';
                document.getElementById('ollo').style.pointerEvents = 'none';
                document.getElementById('indito').style.display = "flex"
            }
            else if(gepEredmeny === 10){
                document.getElementById('eredmeny').innerHTML = "Sajnálom vesztettél"
                document.getElementById('ko').style.pointerEvents = 'none';
                document.getElementById('papir').style.pointerEvents = 'none';
                document.getElementById('ollo').style.pointerEvents = 'none';
                 document.getElementById('indito').style.display = "flex"
             }
        }
    function Ujrainditas() {
        playerEredmeny = 0;
        gepEredmeny = 0;
        document.getElementById('userPointK').textContent = 0;
        document.getElementById('computerPointK').textContent = 0;
        document.getElementById('ko').style.pointerEvents = 'auto'
        document.getElementById('papir').style.pointerEvents = 'auto'
        document.getElementById('ollo').style.pointerEvents = 'auto'
   
        restartButton.style.display = "none";
        

}

restartButton.onclick = Ujrainditas;






}

    
    

    
    

    
   


