const audioFile = document.getElementById('audio')
const playPauseBtn = document.getElementById('play-pause')
const prevBtn = document.getElementById('prev')
const nextBtn = document.getElementById('next')
const shuffleBtn = document.getElementById('shuffle')
const loopBtn = document.getElementById('loop')
const volumeInput = document.getElementById('vol-input')
const bannarImage = document.getElementById('bannar-image')


const titleElement = document.getElementById('title')
const artistElement = document.getElementById('artist')

let currentIndex = 0
let currentSong

songs = [
    {title: 'Wonderfull', artist: 'Burna Boy', src: "audio2.mp3", 
    bannar:"ka.jpg"},
]


changeSong(currentIndex)

function changeSong(index){
    currentSong = songs[currentIndex]

    titleElement.innerText = currentSong.title
    artistElement.innerText = currentElements.artist
    bannarImage.src = currentSong.bannar
}


function togglePlay(){
    if(audioFile.paused){
        audioFile.play();
        playPauseBtn.innerText = 'Pause'

    }else{
        audioFile.pause()
        playPauseBtn.innerText = 'Play'
    }
}


function previousSong(){
 
}


function loopSongSong(){
 
}


function nextSong(){
 
}


function shuffleSong(){
 
}



function changeVolume(){
 
}



