
let userPoint = 0;
let computerPoint = 0;
let buttonPress = 0;

function jatek (userChoice){
    let valasztasok = ["ko","papir","ollo"]
    let random = Math.floor(Math.random()*3)

   document.getElementById("ko").style.borderWidth = 0;
   document.getElementById("ollo").style.borderWidth = 0;
   document.getElementById("papir").style.borderWidth = 0;

   if(userChoice == "ko"){
    document.getElementById("ko").style.borderWidth = "2px";
   }
   else if(userChoice == "ollo"){
    document.getElementById("ollo").style.borderWidth = "2px";
   }
   else{
    document.getElementById("papir").style.borderWidth = "2px";
   }

    

    
    

    let computerChoice = valasztasok[random];

    

    document.getElementById("eredmenyKep").src = `Images/${computerChoice}.png`



   

    console.log(computerChoice)

    if(userChoice == "ko" && computerChoice == "papir"
        || userChoice == "papir" && computerChoice == "ollo"
        || userChoice == "ollo" && computerChoice == "ko"
    )  {
        computerPoint++;
        document.getElementById("eredmeny").innerHTML = "Vesztettél"
        
        buttonPress ++;
       document.getElementById("computerPointK").innerHTML = computerPoint


    }
    else if ( userChoice == "ollo" && computerChoice == "papir" 
        || userChoice == "papir" && computerChoice == "ko"
        || userChoice == "ko" && computerChoice == "papir"
        || userChoice == "ko" && computerChoice == "ollo"
    ){  
          userPoint++;
          
        document.getElementById("eredmeny").innerHTML = "Te nyertél"
        document.getElementById("userPointK").innerHTML = userPoint
        buttonPress ++;
        

    }
    else{
        document.getElementById("eredmeny").innerHTML = "Döntetlen"
        buttonPress ++;
    }
    
    if(buttonPress == 10 ){
        console.log("Játék vége")
        indito =document.getElementById("indito").style.display = "flex"
       document.getElementById("ko" ).onclick = null;
        document.getElementById("papir" ).onclick = null;
         document.getElementById("ollo" ).onclick = null;

        if(indito.onclick){jatek.reload()}
        
            
        
       
         
        
        
    }
       
}
   
    
   
    

    
    

   
    








