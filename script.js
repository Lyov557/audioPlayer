const audioImage = document.querySelector(".audio_image")
const audioName = document.querySelector(".audio_name")
const audioVolumeIcon = document.querySelector(".audio_volume")
const allAudioIcon = document.querySelector(".all_audio")
const randomAudioIcon = document.querySelector(".random_audio")
const repeatAudioIcon = document.querySelector(".audio_repeat")
const favoriteAudioIcon = document.querySelector(".favorite_audio")
const audioInput = document.querySelector(".audio_input")
const audioCurrentTime = document.querySelector(".current_time")
const audioDurationTime = document.querySelector(".duration")
const nextAudioBtn = document.querySelector(".next_btn")
const prevAudioBtn = document.querySelector(".prev_btn")
const playAudioBtn = document.querySelector(".play_btn")
const playAudioIcon = playAudioBtn.querySelector("i")
const audio = document.getElementById("audio")

const audioList = [
    {
        audioSrc: "Rosa Linn - Snap.mp3",
        audioImage: "Rosa Linn - Snap.jpg",
        audioName: "Rosa Linn - Snap",
        isFavorite: false,
    },
    {
        audioSrc: "Christina Perri - A Thousand Years.mp3",
        audioImage: "Christina Perri - a thousand years.jpg",
        audioName: "Christina Perri - a thousand years",
        isFavorite: false,
    },
    {
        audioSrc: "Emin & JONY - Камин.mp3",
        audioImage: "Jony - Kamin.jpg",
        audioName: "Emin & JONY - Камин",
        isFavorite: false,
    },
    {
        audioSrc: "Indila - Derniere Danse.mp3",
        audioImage: "Indila - Love Story.jpg",
        audioName: "Indila - Derniere Danse",
        isFavorite: false,
    },
    {
        audioSrc: "Loreen_-_Tattoo.mp3",
        audioImage: "Loreen - Tattoo.jpg",
        audioName: "Loreen - Tattoo",
        isFavorite: false,
    },
    {
        audioSrc: "natalie-taylor-surrender.mp3",
        audioImage: "Natalie Taylor - Surrender.jpg",
        audioName: "Natalie Taylor - Surrender",
        isFavorite: false,
    },
    {
        audioSrc: "Passenger - Let Her Go.mp3",
        audioImage: "Passenger - Let Her Go.jpg",
        audioName: "Passenger - Let Her Go",
        isFavorite: false,
    },
    {
        audioSrc: "Sia - Unstoppable.mp3",
        audioImage: "Sia - Unstoppable.jpg",
        audioName: "Sia - Unstoppable",
        isFavorite: false,
    },
    {
        audioSrc: "The Irrepressibles - In This Shirt.mp3",
        audioImage: "The Irrepressibles - In This Shirt.jpg",
        audioName: "The Irrepressibles - In This Shirt",
        isFavorite: false,
    },
    {
        audioSrc: "Tom Odell - Another Love.mp3",
        audioImage: "Tom Odel - Another Love.jpg",
        audioName: "Tom Odell - Another Love",
        isFavorite: false,
    },
]

let audioIndex = 0

function loadAudio(index) {
    const myAudio = audioList[index]
    audioImage.src = `images/${myAudio.audioImage}`
    audioName.textContent = myAudio.audioName
    audio.src = `audio/${myAudio.audioSrc}`
}
loadAudio(audioIndex)

function playAudio() {
    audio.play()
    audio.classList.add("isPlay")
}

function pauseAudio() {
    audio.pause()
    audio.classList.remove("isPlay")
}

function timeUpdate(time){
    let minut = Math.round(time / 60)
    let second = Math.round(time % 60)

    return `${minut<10?"0" + minut : minut}:${second < 10 ? "0" + second : second}`
}

playAudioBtn.addEventListener("click", function () {
    if (audio.classList.contains("isPlay")) {
        pauseAudio()
        playAudioIcon.className = "fa fa-play"
    } else {
        playAudio()
        playAudioIcon.className = "fa fa-pause"
    }
})

// playAudioBtn.addEventListener("click",playAudio)
// playAudioBtn.onclick = playAudio

nextAudioBtn.addEventListener("click", function () {
    audioIndex++
    audioIndex > audioList.length - 1 ? audioIndex = 0 : ""       // ? - if-na : else-uma
    loadAudio(audioIndex)
    // if(audio.classList.contains("isPlay")){
    //     playAudio()
    // }
    audio.classList.contains("isPlay") ? audio.play(): ""
})

prevAudioBtn.addEventListener("click", function () {
    audioIndex--
    audioIndex < 0 ? audioIndex = audioList.length - 1 : ""
    loadAudio(audioIndex)
    // if(audio.classList.contains("isPlay")){
    //     playAudio()
    // }
    audio.classList.contains("isPlay") ? audio.play(): ""
})

audio.addEventListener("timeupdate",function(){
    let duration = Math.round(audio.duration)
    let currentTime = Math.round(audio.currentTime )
    audioCurrentTime.textContent = timeUpdate(currentTime)
    audioDurationTime.textContent = timeUpdate(duration)
})