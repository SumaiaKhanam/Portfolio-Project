// For Current Time
function updateDateTime() {
    const now = new Date();
    const dateTimeString = now.toLocaleString(); // Local Formate Date & Time
    document.getElementById("current-datetime").innerText = dateTimeString;
}

// First Call and Per Second Update
updateDateTime();
setInterval(updateDateTime, 1000);