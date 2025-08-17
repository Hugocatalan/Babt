window.addEventListener('DOMContentLoaded', (event) => {
    // Contador regresivo
    const countdownElement = document.getElementById('countdown');
    const targetDate = new Date("Sep 14, 2025 00:00:00").getTime();

    const interval = setInterval(() => {
        const now = new Date().getTime();
        const distance = targetDate - now;

        const days = Math.floor(distance / (1000 * 60 * 60 * 24));
        const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
        const seconds = Math.floor((distance % (1000 * 60)) / 1000);

        countdownElement.innerHTML = days + "d " + hours + "h " 
            + minutes + "m " + seconds + "s ";

        if (distance < 0) {
            clearInterval(interval);
            countdownElement.innerHTML = "¡Llegó el gran día!";
        }
    }, 1000);

    // Audio automático invisible
    const audio = new Audio('audio/cha-la-short.mp3');
    audio.loop = true;
    audio.volume = 0.5;

    const playPromise = audio.play();
    if (playPromise !== undefined) {
        playPromise.then(() => {
            // Reproducción automática exitosa
        }).catch(error => {
            console.log("Autoplay bloqueado, espera interacción del usuario");
            // Opcional: podés mostrar un botón Play/Pause para el usuario
        });
    }
});
