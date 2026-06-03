const musica =
document.getElementById("musica");

window.onload = () => {

    mostrarConfeti();

    musica.play().catch(() => {

        console.log(
            "Autoplay bloqueado por el navegador"
        );

    });

};

function toggleMusic(){

    if(musica.paused){

        musica.play();

    }else{

        musica.pause();

    }

}

function mostrarConfeti(){

    confetti({

        particleCount:200,

        spread:120,

        origin:{
            y:0.6
        }

    });

}