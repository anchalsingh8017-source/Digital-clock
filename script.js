/**
 * updateClock Function
 * Fetches the current date and time and updates the DOM elements.
 */
function updateClock() {
    // Initialize a new Date object to get the current time
    const now = new Date();

    // Arrays to map numerical values to names
    const days = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
    const months = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];

    // --- Extract Date Components ---
    const dayName = days[now.getDay()];
    const date = now.getDate();
    const monthName = months[now.getMonth()];
    const year = now.getFullYear();

    // --- Extract Time Components ---
    let hours = now.getHours();
    let minutes = now.getMinutes();
    let seconds = now.getSeconds();
    
    // Determine AM or PM suffix
    const ampm = hours >= 12 ? 'PM' : 'AM';

    // Convert to 12-hour format
    hours = hours % 12;
    hours = hours ? hours : 12; // if hour is 0, set it to 12

    // --- Formatting ---
    // Add leading zeroes to single-digit numbers for consistent layout
    hours = hours < 10 ? '0' + hours : hours;
    minutes = minutes < 10 ? '0' + minutes : minutes;
    seconds = seconds < 10 ? '0' + seconds : seconds;
    
    // Format date with leading zero if needed
    const dateFormatted = date < 10 ? '0' + date : date;

    // --- Update DOM Elements ---
    document.getElementById('day').textContent = dayName;
    document.getElementById('date').textContent = dateFormatted;
    document.getElementById('month').textContent = monthName;
    document.getElementById('year').textContent = year;
    
    document.getElementById('hours').textContent = hours;
    document.getElementById('minutes').textContent = minutes;
    document.getElementById('seconds').textContent = seconds;
    document.getElementById('ampm').textContent = ampm;
}

// Call updateClock immediately so the clock doesn't show default HTML values on load
updateClock();

// Set interval to update the clock every 1000 milliseconds (1 second)
setInterval(updateClock, 1000);
