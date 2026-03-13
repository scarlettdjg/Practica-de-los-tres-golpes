let imagen = document.getElementById('imagen');
let audio = document.getElementById('audio');
let reproduciendo = false;

imagen.addEventListener('click', () => {
    if (!reproduciendo) {
        audio.play();
        reproduciendo = true;
    } else {
        audio.pause();
        reproduciendo = false;
    }
});