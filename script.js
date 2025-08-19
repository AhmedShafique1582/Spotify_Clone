const audio = document.querySelector('.audioplayer');
const cards = Array.from(document.querySelectorAll('.card'));
let currentIndex = 0; // track which song is playing


// Function to load and play a song
function loadSong(index) {
    const card = cards[index];
    const title = card.dataset.title;
    const artist = card.dataset.artist;
    const src = card.dataset.src;
    const cover = card.dataset.cover;

    console.log(`Playing: ${title} by ${artist}`);

    audio.src = src;
    audio.play();

    document.querySelector('.songpic').src = cover;
    document.querySelector('.playerbar_songinfo h3').textContent = title;
    document.querySelector('.playerbar_songinfo p').textContent = artist;

    isplaying = true;
    play_pause.src = "src/pause.svg";
}

// Clicking a card plays that song
cards.forEach((card, index) => {
    card.addEventListener('click', () => {
        currentIndex = index; // update currentIndex
        loadSong(currentIndex);
    });
});

// Play / Pause toggle
let play_pause = document.querySelector(".audioplay");
let isplaying = false;

play_pause.addEventListener('click', () => {
    if (isplaying) {
        audio.pause();
        isplaying = false;
        play_pause.src = "src/audioplay.svg";
    } else {
        audio.play();
        isplaying = true;
        play_pause.src = "src/pause.svg";
    }
});

// Next button
let next = document.querySelector('.audionext');
next.addEventListener('click', () => {
    currentIndex = (currentIndex + 1) % cards.length;
    loadSong(currentIndex);
});


// Previous button
let prev = document.querySelector('.audioprev');
prev.addEventListener('click', () => {
    currentIndex = (currentIndex - 1 + cards.length) % cards.length;
    loadSong(currentIndex);
});

let totaltime = document.querySelector('.totaltime');

audio.addEventListener('loadedmetadata', () => {
    // Runs when audio metadata (like duration) is available
    totaltime.textContent = formatTime(audio.duration);
});

// Format mm:ss
function formatTime(seconds) {
    let mins = Math.floor(seconds / 60);
    let secs = Math.floor(seconds % 60);
    if (secs < 10) secs = "0" + secs;
    return `${mins}:${secs}`;
}

let progressedTime = document.querySelector('.progessedtime');

audio.addEventListener('timeupdate', () => {
    progressedTime.textContent = formatTime(audio.currentTime);
});



let progressBar = document.getElementById('progressBar');

audio.addEventListener('timeupdate', () => {
    progressBar.max = audio.duration;
    progressBar.value = audio.currentTime;

    let percent = (audio.currentTime / audio.duration) * 100;
    progressBar.style.setProperty('--progress', percent + '%');

    progressBar.addEventListener('input', () => {
        audio.currentTime = progressBar.value;
    })

    audio.addEventListener('ended', () => {
        currentIndex = (currentIndex + 1) % cards.length;
        loadSong(currentIndex);
    })
})

let volumeSlider = document.getElementById('volume');
let volumeicon = document.getElementById('volumeicon');

volumeSlider.addEventListener('input', () => {
    let value = volumeSlider.value;   
    audio.volume = value / 100;       
    volumeSlider.style.setProperty('--volume-progress', value + '%');

    if (value == 0) {
        volumeicon.src = "src/mute.svg";
    } 
    else if (value > 0 && value <= 50) {
        volumeicon.src = "src/halfvol.svg";
    } 
    else {
        volumeicon.src = "src/fullvol.svg";
    }
});

let lastVolume = 100; 

volumeicon.addEventListener('click', () => {
    if (audio.volume > 0) {
        // Mute
        lastVolume = volumeSlider.value;  
        audio.volume = 0;
        volumeSlider.value = 0;
        volumeSlider.style.setProperty('--volume-progress', '0%');
        volumeicon.src = "src/mute.svg";
    } else {
        // Unmute
        audio.volume = lastVolume / 100;
        volumeSlider.value = lastVolume;
        volumeSlider.style.setProperty('--volume-progress', lastVolume + '%');

        if (lastVolume <= 50) {
            volumeicon.src = "src/halfvol.svg";
        } else {
            volumeicon.src = "src/fullvol.svg";
        }
    }
});

window.addEventListener("DOMContentLoaded", () => {
    volumeSlider.value = 50;
    audio.volume = 0.5;
    volumeSlider.style.setProperty('--volume-progress', '50%');
    volumeicon.src = "src/halfvol.svg"; 
});

