console.log("Welcome to Spotify");

// Initialize Variables
let songIndex = 0;
let audioElement = new Audio("1.mp3");

let masterPlay = document.getElementById("masterPlay");
let myProgressBar = document.getElementById("myProgressBar");
let gif = document.getElementById("gif");
let masterSongName = document.getElementById("masterSongName");
let songItems = Array.from(document.getElementsByClassName("songItem"));

let songs = [
    {
        songName: "Warriyo - Mortals [NCS Release]",
        filePath: "1.mp3",
        coverPath: "1.jpg"
    },
    {
        songName: "Cielo - Huma-Huma",
        filePath: "2.mp3",
        coverPath: "2.jpg"
    },
    {
        songName: "DEAF KEV - Invincible [NCS Release]",
        filePath: "3.mp3",
        coverPath: "3.jpg"
    },
    {
        songName: "Different Heaven & EH!DE - My Heart",
        filePath: "4.mp3",
        coverPath: "4.jpg"
    },
    {
        songName: "Janji - Heroes Tonight",
        filePath: "5.mp3",
        coverPath: "5.jpg"
    },
    {
        songName: "Rabba - Salam-e-Ishq",
        filePath: "6.mp3",
        coverPath: "6 (1).jpg"
    },
    {
        songName: "Sakhiyaan",
        filePath: "7.mp3",
        coverPath: "7 (1).jpg"
    },
    {
        songName: "Bhula Dena",
        filePath: "8.mp3",
        coverPath: "8 (1).jpg"
    },
    {
        songName: "Tumhari Kasam",
        filePath: "9.mp3",
        coverPath: "9 (1).jpg"
    },
    {
        songName: "Na Jaana",
        filePath: "10.mp3",
        coverPath: "10.jpg"
    }
];

// Load Songs
songItems.forEach((element, i) => {
    element.getElementsByTagName("img")[0].src = songs[i].coverPath;
    element.getElementsByClassName("songName")[0].innerText = songs[i].songName;
});

// Master Play
masterPlay.addEventListener("click", () => {

    if (audioElement.paused || audioElement.currentTime <= 0) {

        audioElement.play();

        masterPlay.classList.remove("fa-play-circle");
        masterPlay.classList.add("fa-pause-circle");

        gif.style.opacity = 1;

    } else {

        audioElement.pause();

        masterPlay.classList.remove("fa-pause-circle");
        masterPlay.classList.add("fa-play-circle");

        gif.style.opacity = 0;
    }

});

// Progress Bar
audioElement.addEventListener("timeupdate", () => {

    let progress = parseInt((audioElement.currentTime / audioElement.duration) * 100);

    if (!isNaN(progress)) {
        myProgressBar.value = progress;
    }

});

myProgressBar.addEventListener("input", () => {

    audioElement.currentTime =
        (myProgressBar.value * audioElement.duration) / 100;

});

// Reset Icons
const makeAllPlays = () => {

    Array.from(document.getElementsByClassName("songItemPlay")).forEach((element) => {

        element.classList.remove("fa-pause-circle");
        element.classList.add("fa-play-circle");

    });

};

// Individual Play
Array.from(document.getElementsByClassName("songItemPlay")).forEach((element) => {

    element.addEventListener("click", (e) => {

        makeAllPlays();

        songIndex = parseInt(e.target.id);

        e.target.classList.remove("fa-play-circle");
        e.target.classList.add("fa-pause-circle");

        audioElement.src = songs[songIndex].filePath;

        masterSongName.innerText = songs[songIndex].songName;

        audioElement.currentTime = 0;

        audioElement.play();

        gif.style.opacity = 1;

        masterPlay.classList.remove("fa-play-circle");
        masterPlay.classList.add("fa-pause-circle");

    });

});

// Next
document.getElementById("next").addEventListener("click", () => {

    if (songIndex >= songs.length - 1) {
        songIndex = 0;
    } else {
        songIndex++;
    }

    audioElement.src = songs[songIndex].filePath;
    masterSongName.innerText = songs[songIndex].songName;
    audioElement.currentTime = 0;
    audioElement.play();

    masterPlay.classList.remove("fa-play-circle");
    masterPlay.classList.add("fa-pause-circle");

    gif.style.opacity = 1;

});

// Previous
document.getElementById("previous").addEventListener("click", () => {

    if (songIndex <= 0) {
        songIndex = songs.length - 1;
    } else {
        songIndex--;
    }

    audioElement.src = songs[songIndex].filePath;
    masterSongName.innerText = songs[songIndex].songName;
    audioElement.currentTime = 0;
    audioElement.play();

    masterPlay.classList.remove("fa-play-circle");
    masterPlay.classList.add("fa-pause-circle");

    gif.style.opacity = 1;

});
