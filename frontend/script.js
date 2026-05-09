let night = false;

function toggleRoom(){
    const bg = document.getElementById("bg");
    const slider = document.getElementById("slider");
    const toggle = document.getElementById("toggle");

    night = !night;

    if(night){
        bg.style.backgroundImage = "url('Room-N.jpeg')";
        slider.style.transform = "translateX(45px)";
        slider.innerHTML = "🌙";
        toggle.style.background = "#111";
    } else {
        bg.style.backgroundImage = "url('Room-D.jpeg')";
        slider.style.transform = "translateX(0)";
        slider.innerHTML = "☀️";
        toggle.style.background = "#333";
    }
}