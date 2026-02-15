const ball = document.getElementById("ball");
document.addEventListener("keydown", handleKeyPress);

let Tposition =0;
let Lposition =0;

function handleKeyPress(e){
    if(e.code === 'ArrowLeft'){
        Lposition = Lposition - 10;
    }

    if(e.code === 'ArrowRight'){
        Lposition = Lposition + 10;
    }

    if(e.code === 'ArrowUp'){
        Tposition = Tposition - 10;
    }

    if(e.code === "ArrowDown"){
        Tposition = Tposition + 10;
    }
    refresh();
}

function refresh() {
    ball.style.left = Lposition + 'px';
    ball.style.top = Tposition + 'px';
}