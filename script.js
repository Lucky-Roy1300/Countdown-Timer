const countdownDate = new Date("Dec 31, 2025 23:59:59").getTime();

const circles = {
    days: document.getElementById("days-circle"),
    hours: document.getElementById("hours-circle"),
    minutes: document.getElementById("minutes-circle"),
    seconds: document.getElementById("seconds-circle")
};

const dashArray = 2 * Math.PI * 45; 

function updateTimer() {
    const now = new Date().getTime();
    const distance = countdownDate - now;

    if (distance < 0) {
        document.querySelector(".countdown").innerHTML = "<h2>EXPIRED</h2>";
        clearInterval(interval);
        return;
    }

    const days = Math.floor(distance / (1000 * 60 * 60 * 24));
    const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((distance % (1000 * 60)) / 1000);

    document.getElementById("days").innerText = days;
    document.getElementById("hours").innerText = hours;
    document.getElementById("minutes").innerText = minutes;
    document.getElementById("seconds").innerText = seconds;

    circles.days.style.strokeDashoffset = dashArray - (dashArray * days / 365);
    circles.hours.style.strokeDashoffset = dashArray - (dashArray * hours / 24);
    circles.minutes.style.strokeDashoffset = dashArray - (dashArray * minutes / 60);
    circles.seconds.style.strokeDashoffset = dashArray - (dashArray * seconds / 60);
}

const interval = setInterval(updateTimer, 1000);
updateTimer();
