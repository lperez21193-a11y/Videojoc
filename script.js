let canvas;
let ctx;
let FPS = 50
let imatge;
let imagen2;
let imagen3;
let imagen4;
let imagen5;
let ampleC = 50
let altC = 50
let retras = 0
let tilemap;
let Gracia;
let crisca;
let teresa;
let marina;
let Protagonista;

let clau = 0


let escenari = [
    [3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3],
    [3,0,0,0,3,0,0,0,0,0,0,0,3,0,0,0,0,0,3,0,0,0,0,0,3,1,0,0,0,0,0,0,0,0,0,0,0,3],
    [3,0,3,0,3,0,3,3,3,0,3,0,3,0,3,0,3,0,3,0,3,3,0,3,0,3,0,3,3,3,0,3,0,3,0,0,0,3],
    [3,0,3,0,0,0,0,0,3,0,3,0,0,0,3,0,0,0,0,0,0,3,0,0,0,3,0,0,0,3,0,0,0,3,0,3,0,3],
    [3,0,3,3,3,3,3,0,3,0,3,3,3,0,3,3,3,3,3,3,0,3,3,3,0,3,3,3,0,3,3,3,0,3,0,3,0,3],
    [3,0,0,0,0,0,3,0,0,0,0,0,0,0,0,0,0,0,0,3,0,0,0,0,0,0,0,0,0,0,0,0,0,3,0,3,0,3],
    [3,3,3,3,3,0,3,3,3,3,3,3,3,3,3,3,3,3,0,3,3,3,3,3,3,3,3,3,3,0,3,3,3,3,0,3,0,3],
    [3,1,0,0,3,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,3,0,3],
    [3,0,3,0,3,3,3,3,3,3,0,3,3,3,0,3,3,3,3,3,0,3,3,3,3,3,0,3,3,3,3,3,3,3,0,3,0,3],
    [3,0,3,0,0,0,0,0,0,3,0,0,0,0,0,3,1,0,0,0,0,0,0,0,0,3,0,0,0,0,0,0,0,3,0,0,0,3],
    [3,0,3,3,3,3,0,3,3,3,3,3,3,3,0,3,3,3,3,3,3,0,3,3,3,3,3,3,3,0,3,3,3,3,0,3,3,3],
    [3,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,3,0,0,0,0,0,3],
    [3,3,3,3,3,3,3,3,3,3,0,3,3,3,3,3,3,3,3,3,3,0,3,3,3,3,3,3,3,3,3,3,3,0,0,0,0,3],
    [3,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,3,0,0,0,3],
    [3,0,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,0,0,3],
    [3,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,2,3],
    [3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3],
    [3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3]
]
    


function dibuixaEscenari() {
    for (let y = 0; y < 18; y++) {
        for (let x = 0; x < 38; x++) {
    
        let tile = escenari[y][x]
            ctx.drawImage(tilemap, tile*32,0,32,32, x*ampleC, y*altC, ampleC, altC)
        }
}
}

//inicia el joc nomes una vegada
function inicializar() {
    canvas = document.getElementById("pantalla")
    ctx = canvas.getContext('2d');
    imatge = new Image();
    imatge.src = './Imagen/fotofinal.png'
    imagen2 = new Image();
    imagen2.src = './Imagen/Imagen2final.png'
    imagen3 = new Image();
    imagen3.src = './Imagen/Pua.jpg'
    imagen4 = new Image();
    imagen4.src = './Imagen/Gracia2.webp'
    imagen5 = new Image();
    imagen5.src = './Imagen/Mulan.png'
    Gracia = new personatge(1750, 750, imagen4)
    teresa = new personatge(100, 750, imagen2)
    marina = new personatge(1300, 100, imagen3)
    crisca = new personatge(1800, 700,imagen5)
    Protagonista = new prota(100, 50);
    tilemap = new Image();
    tilemap.src = './Imagen/mapa.png'


    //interval q se exacuta 50 vegades per segon
    setInterval(function () {
        principal();
    }, 1000 / FPS)
}
//fa efecte de borrar pantalla
function borrarPantalla() {
    canvas.width = 1900
    canvas.height = 900
}

let prota = function (x, y,) {
    this.x = x;
    this.y = y;
    
    this.vidas = 3
   
    
  this.mort = function(x,y){
    let tumba = false;
    if(this.x == x && this.y == y){
        tumba = true;
    }
    return tumba
}

    this.dibuixa = function () {
        ctx.drawImage(imatge, this.x, this.y, 50, 50)
    }
    this.margenes = function (x, y) {
        let colisio;
        if (escenari[y / 50][x / 50] == 3) {
            colisio = true;
            return colisio;
        }

        return colisio;
    }
    this.texte = function () {
        ctx.font = '30px impact'
        ctx.fillStyle = '#f0ebeb99'
        ctx.fillText("X: " + this.x + " Y: " + this.y, 50, 40)
        ctx.fillText("Vidas: " + this.vidas, 230, 40)
     
    }

    this.logica = function () {
        if (escenari[this.y / 50][this.x / 50] == 1) {
            clau++;
            alert("Has econtrado la llave. Te faltan "+(5-clau)+" llaves")
            escenari[this.y / 50][this.x / 50] = 0
        }
        if (escenari[this.y / 50][this.x / 50] == 2) {
            if (clau == 5) {
                alert("Merezco el 10!!! 😉")
            } else {
                alert("Esta cerrado, idiota 😢")
            }
        }
    }
    this.adalt = function () {

        if (!this.margenes(this.x, this.y - 50)) {
            this.y = this.y - 50
            this.logica()
        }
    }
    this.baix = function () {

        if (!this.margenes(this.x, this.y + 50)) {
            this.y = this.y + 50
            this.logica()
        }
    }
    this.dreta = function () {

        if (!this.margenes(this.x + 50, this.y)) {
            this.x = this.x + 50
            this.logica()
        }
    }
    this.esquerra = function () {

        if (!this.margenes(this.x - 50, this.y)) {
            this.x = this.x - 50
            this.logica()
        }

    }
}

let personatge = function (x, y, i) {
    this.x = x;
    this.y = y;
    this.i = i
    

    this.dibuixa = function () {
        ctx.drawImage(this.i, this.x, this.y, 50, 50)
    }


    this.margenes = function (x, y) {
        let colisio = false;
        
        if(escenari[y/50][x/50] == 3) {
            colisio = true;
        }
 
        return colisio;
    }




    this.mou = function () {
        let murio = Protagonista.mort(this.x, this.y)
        if(murio){
            if(Protagonista.vidas > 0){
                Protagonista.vidas--
                Protagonista.x = 100
            Protagonista.y = 50
            }
            if(Protagonista.vidas == 0){
                alert("HAS MUERT0")
                Protagonista.x = 100
            Protagonista.y = 50
            Protagonista.vidas = 3;
            escenari[7][1] = 1
            escenari[15][1] = 1
            escenari[9][16] = 1
            escenari[1][25] = 1
            escenari[13][32] = 1

            clau = 0;
            }
            
        }


        retras++;
        if (retras == 50) {
            retras = 0
            let posicio = Math.floor(Math.random() * 4)
            if (posicio == 0) {
                if (!this.margenes(this.x - 50, this.y)) {
                    this.x = this.x - 50
                }
            }
            if (posicio == 1) {
                if (!this.margenes(this.x + 50, this.y)) {
                    this.x = this.x + 50
                }
            }
            if (posicio == 2) {
                if (!this.margenes(this.x, this.y-50)) {
                    this.y = this.y - 50
                }
            }
            if (posicio == 3) {
                if (!this.margenes(this.x, this.y+50)) {
                    this.y = this.y + 50
                }
            }

        }
    }
}


document.addEventListener('keydown', function (tecla) {
    if (tecla.key == 'ArrowUp') {
        Protagonista.adalt()
    }
    if (tecla.key == 'ArrowDown') {
        Protagonista.baix()
    } if (tecla.key == 'ArrowRight') {
        Protagonista.dreta()
    } if (tecla.key == 'ArrowLeft') {
        Protagonista.esquerra()
    }
})



function principal() {
    borrarPantalla();
    dibuixaEscenari();
    Protagonista.dibuixa()
    Protagonista.texte()
    marina.dibuixa()
    Gracia.dibuixa()
    teresa.dibuixa()
    crisca.dibuixa()
    marina.mou()
    Gracia.mou()
    teresa.mou()
    crisca.mou()

}