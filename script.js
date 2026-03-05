    const inputOras=document.getElementById('oras');
    const lupa=document.getElementById('lupa');
    const disp=document.getElementsByClassName("info_tot")[0];

    inputOras.addEventListener('keypress', function(event){
        if (event.key==='Enter'){
            Vreme()
        }
    });

    async function Vreme(){
        const orasCautat=inputOras.value;
        const apiKey='24f70ecc2741c42d5e334109ed602021';
        const url=`https://api.openweathermap.org/data/2.5/weather?q=${orasCautat}&appid=${apiKey}&units=metric`;

        try{
            const raspuns=await fetch(url);
            const dateMeteo=await raspuns.json();
            
            const vreme=document.getElementById('temp');
            const umiditate=document.getElementById('umid');
            const vant=document.getElementById('vant');
            const icon=document.getElementById("poza_vreme");
            const par=document.getElementsByTagName("p")

            const icon_code=dateMeteo.weather[0].icon

            vreme.textContent=Math.round(dateMeteo.main.temp) + " °C";
            umiditate.textContent=Math.round(dateMeteo.main.humidity) + " %";
            vant.textContent=Math.round(dateMeteo.wind.speed) + "km/h";
            icon.src=`https://openweathermap.org/img/wn/${icon_code}@4x.png`;
            icon.style.display='block';
            disp.style.display='block';

            
        }

        catch (eroare){
            alert("Verifica numele orasului");
            console.error(eroare);
        }
    }   

    lupa.addEventListener('click', Vreme);