const slider = document.getElementById("slider");
const sliderContainer = document.getElementById("goSignup");
const loginButton = document.getElementById("goLogin");

goSignup.onclick = () => {
    slider.style.transform = "translateX(420px)";
};

goLogin.onclick = () => {
    slider.style.transform = "translateX(0)";
}