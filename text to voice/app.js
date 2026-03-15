const textInput = document.getElementById("text");
const speakBtn = document.getElementById("speak");
const rate = document.getElementById("rate");
const pitch = document.getElementById("pitch");
const pauseBtn = document.getElementById("pause");
const resumeBtn = document.getElementById("resume");
const stopBtn = document.getElementById("stop");
const voiceSelect = document.getElementById("voiceSelect");
const btn = document.getElementById("mode");



speakBtn.addEventListener("click", function(){
    const text = textInput.value;
    const speech = new SpeechSynthesisUtterance(text);
    const voices = speechSynthesis.getVoices();
    speech.voice = voices[voiceSelect.value];
    speech.rate = rate.value;
    speech.pitch = pitch.value;

    window.speechSynthesis.speak(speech);

});

pauseBtn.addEventListener("click", function(){
    window.speechSynthesis.pause();
});

resumeBtn.addEventListener("click", function(){
    window.speechSynthesis.resume();
});

stopBtn.addEventListener("click", function(){
    window.speechSynthesis.cancel();
});


function loadVoices(){
    const voices = speechSynthesis.getVoices();
    voiceSelect.innerHTML = "";

    voices.forEach((voice, index) => {
        const option = document.createElement("option");
        option.value = index;
        option.text = voice.name;
        voiceSelect.appendChild(option);
    });
}
speechSynthesis.onvoiceschanged = loadVoices;
let theme = "light";
btn.addEventListener("click" ,()=>{
    const body = document.querySelector("body");
    console.log("clicked")
    if(theme==="light"){
         body.style.background= "#000";
         theme = "dark"
    }else{
        body.style.background= "#fff";
        theme = "light"
    }
   
});
