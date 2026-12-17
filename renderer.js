const audio = document.querySelector('audio');
const input = document.querySelector('input[type="file"]');
const playButton = document.getElementById('play-button');
const timeLeft = document.getElementById('time-left');
const totalTime = document.getElementById('total-time');
const tableBody = document.getElementById('table-body');
const addButton = document.querySelector('.icon-plus').parentElement;
const clearButton = document.querySelector('.toolbar-footer .btn');

let playlist = [];
let currentIndex = 0;

// Load files
addButton.addEventListener('click', () => {
    input.click();
});

input.addEventListener('change', (e) => {
    const files = Array.from(e.target.files);
    files.forEach(file => {
        playlist.push(file);
        const row = document.createElement('tr');
        row.innerHTML = `
            <td>${file.name}</td>
            <td>Unknown</td>
            <td>Loading...</td>
        `;
        tableBody.appendChild(row);//
    });

    if (playlist.length === files.length) {
        loadTrack(0);
    }
});

// Play/pause toggle
playButton.addEventListener('click', () => {
    if (audio.src) { // si un source audio estd eja chargee 
        if (audio.paused) {
            audio.play();
            playButton.querySelector('span').className = 'icon icon-pause';
        } else {
            audio.pause();
            playButton.querySelector('span').className = 'icon icon-play';
        }
    }
});

// Load a specific track
function loadTrack(index) {
    const file = playlist[index];
    if (file) {
        audio.src = URL.createObjectURL(file);// lien temporaire vers le fichier pour pouvoir le lire
        audio.load(); //on charge l' audio
        audio.play();
        playButton.querySelector('span').className = 'icon icon-pause';// l'icon pause
        audio.onloadedmetadata = () => {
            totalTime.textContent = formatTime(audio.duration);
            updateDurationInTable(index, audio.duration);
        };
    }
}

// Clear Playlist
clearButton.addEventListener('click', () => {
    playlist = [];
    currentIndex = 0;
    tableBody.innerHTML = '';
    audio.pause();
    audio.src = '';
    timeLeft.textContent = '00:00';
    totalTime.textContent = '00:00';
    playButton.querySelector('span').className = 'icon icon-play';// remet le bouton sur play
});

// Time update
audio.addEventListener('timeupdate', () => {
    timeLeft.textContent = formatTime(audio.currentTime);
});

// Helper
function formatTime(sec) {
    const minutes = Math.floor(sec / 60) || 0;
    const seconds = Math.floor(sec % 60) || 0;
    return `${minutes.toString().padStart(2,'0')}:${seconds.toString().padStart(2,'0')}`;
}

// Update Duration in Table
function updateDurationInTable(index, duration) {
    const rows = tableBody.querySelectorAll('tr');
    if (rows[index]) {
        rows[index].children[2].textContent = formatTime(duration);
    }
}
