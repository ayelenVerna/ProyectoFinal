/*rompecabezas*/

let menu= document.querySelector('.menu');
let flag=false;
let contador=0;

let imagenesCorrectas = {
  dropzone1: "Rompe1.png",
  dropzone2: "rompe2.png",
  dropzone3: "Rompe3.png"
};

let botonReiniciar=document.querySelector(".botonReiniciar")

function iniciar() {
  const piezas = document.querySelectorAll ('.piezas');
  const dropzones = document.querySelectorAll('.dropzone');

  piezas.forEach(pieza => {
    pieza.addEventListener('dragstart', arrastrado);
  });

  dropzones.forEach(dz => {
    dz.addEventListener('dragenter', e => e.preventDefault());
    dz.addEventListener('dragover', e => e.preventDefault());
    dz.addEventListener('drop', soltado);
  });
}

function arrastrado(e) {
  elemento = e.target;
  e.dataTransfer.setData('Text', elemento.getAttribute('id'));
}

async function soltado(e) {
  e.preventDefault();
  const id = e.dataTransfer.getData('Text');
  const imagen = document.getElementById(id);
  
  const contenedor = e.target.tagName === 'P' ? e.target.parentNode : e.target;
  contenedor.innerHTML = `<img src="${imagen.src}" height="100%" width="100%">`;
  contador++;
  imagen.style.display = 'none'; 

  if (contador === 3) {
    comprobarSolucion();
  }
}

function comprobarSolucion() {
  const sonCorrectas = Object.keys(imagenesCorrectas).every(key => {
    const img = document.querySelector(`#${key} > img`);
    return img && img.getAttribute("src").includes(imagenesCorrectas[key]);
  });

  document.querySelector('.dropzones').style.transform = "scale(1.5)";
  document.querySelector('.dropzones').style.gap = "0";
  document.querySelectorAll('.dropzone').forEach(dropzone => {
    dropzone.style.border = "0";
  });

  if (sonCorrectas) {
    setTimeout(() => {
      document.querySelector('.dropzones').style.transform = "scale(1)";
    }, 3000);
     setTimeout(() => {
      mostrarMensajeFelicitaciones();
    }, 6000);
     botonReiniciar.classList.add('visible');
    
  } else {
    document.querySelectorAll('.dropzone').forEach(dropzone => {
      dropzone.style.opacity = "0.9";
      dropzone.classList.remove("cajaHover");
      dropzone.style.transform="scale(1)";
      botonReiniciar.classList.add('visible');
    });
    setTimeout(() => {
      document.querySelector(".dropzones").style.transform="scale(1)";
      botonReiniciar.classList.add('visible');
      document.querySelector('.hablemos').innerHTML = `Lo sentimos, puzzle no resuelto.<br/>Prueba otra vez`;
      Object.assign(document.querySelector('.hablemos').style, {
        animation: "felicitaciones 2s forwards",
        zIndex: 10,
        fontSize: "50px",
        textAlign:"center",
        color:"white",
        textShadow: "2px 2px #808080, 6px 6px black",
        padding: "0",
        gap:"0",
        zIndex:10
      });
    }, 5000);
  }
}
function mostrarMensajeFelicitaciones() {
  const main = document.querySelector('main');
  main.innerHTML = `<div class="mensaje-felicitaciones">Felicitaciones!!<br>Puzzle correctamente resuelto</div>`;
  Object.assign(main.style, {
    position: "relative",
    width: "100%",
    height: "100%",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#FFFFFF",
    color: "#2F3645",
    fontSize: "50px",
    textAlign: "center",
    textShadow:"1px 1px white, 2px 2px gray;",
    zIndex: 10,
    animation:"felicitaciones 1.5s" 
   
  });
}

    function reinicio() {

    window.location.reload();
}

iniciar()

/*navegacion al hacer scroll*/
window.addEventListener('scroll', function() {
  let navegacion = document.querySelector('.navegacion'); 
  let scrollPosition = window.scrollY;

  if (scrollPosition > 50) { 
    navegacion.classList.add('scrolled');
    document.querySelector(".contenedor1").style="animation:slideInLeft 7s forwards;"
    document.querySelector("#historiaLink").style=" animation:slideInLeft 7s forwards;"
    document.querySelector(".contenedor2").style="animation: slideInRight 4s forwards;"
    document.querySelector("#juegoLink").style="animation: slideInRight 4s forwards;"
    
  } else {
    navegacion.classList.remove('scrolled');
  }
});

/*compu al cargar*/
document.addEventListener('DOMContentLoaded', function() {
      let compu = document.getElementById('compu');
      compu.style.opacity = 1;
    });

/*scroll Historia*/
  
let img1 = document.getElementById('img1');
let img2 = document.getElementById('img2');
let img3 = document.getElementById('img3');
let textoImg1 = document.getElementById('textoImg1');
let textoImg2 = document.getElementById('textoImg2');
let textoImg3 = document.getElementById('textoImg3');


let activarAnimacion = (entradas, observador) => {
  entradas.forEach(entrada => {
    if (entrada.isIntersecting) {
      
      if (entrada.target === img1) {
        img1.style.animation = 'slideInHistoria4 1.5s ease-in-out forwards';
      }
      if (entrada.target === textoImg1) {
        textoImg1.style.animation = 'slideInHistoria1 1.5s ease-in-out forwards';
      }
      if (entrada.target === textoImg2) {
        textoImg2.style.animation = 'slideInHistoria2 1.5s ease-in-out forwards';
      }
      if (entrada.target === img2) {
        img2.style.animation = 'slideInHistoria3 1.5s ease-in-out forwards';
      }
      if (entrada.target === img3) {
        img3.style.animation = 'slideInHistoria4 1.5s ease-in-out forwards';
      }
      if (entrada.target === textoImg3) {
        textoImg3.style.animation = 'slideInHistoria1 1.5s ease-in-out forwards';
      }
    }
  });
};


let observador = new IntersectionObserver(activarAnimacion, {
  threshold: 0.5 
});


observador.observe(img1);
observador.observe(textoImg1);
observador.observe(textoImg2);
observador.observe(img2);
observador.observe(img3);
observador.observe(textoImg3);

              
/*video*/

let botonPausa=document.querySelector("#pausa");
let botonPlay=document.querySelector("#play");
let video=document.querySelector("video");

let intervalo;

botonPlay.addEventListener("click",()=>{
 
    video.play();
    console.dir(video)
    
    let duracionActual=document.querySelector("#actual");
    
    intervalo=setInterval(()=>{
        duracionActual.textContent=editarDuracion(video.currentTime);
        console.log(video.currentTime);
           },1000)
  });

botonPausa.addEventListener("click",()=>{
    video.pause();
      clearInterval(intervalo)
});

let editarDuracion=(duracionMultimedia)=>{
    if(duracionMultimedia<60){
        return `00:${duracionMultimedia.toFixed(0)}`;
    }else{
        let minutos=duracionMultimedia/60;
        let segundos=duracionMultimedia%60;
        return `${minutos.toFixed(0)}:${segundos.toFixed(0)}`;        
    }
};


     