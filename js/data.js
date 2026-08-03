

const inputs = document.querySelectorAll('.searchInput');
const cards = document.querySelectorAll('.video-card');

function filterVideos(value) {
    value = value.toLowerCase();

    cards.forEach(card => {
        const title = card.querySelector('h1').innerText.toLowerCase();
        const description = card.querySelector('p').innerText.toLowerCase();

        const text = title + " " + description;

        card.style.display = text.includes(value) ? "" : "none";
    });
}
inputs.forEach(input => {

    input.addEventListener("input", () => {

        inputs.forEach(other => {

            if (other !== input) {
                other.value = input.value;
            }

        });

        if (input.value === "") {
            filterVideos("");
        }

    });

    input.addEventListener("keydown", (e) => {

        if (e.key === "Enter") {
            filterVideos(input.value);
        }

    });

});




// phone search Button

const phoneSearchBtn = document.getElementById("phoneSearchBtn");

document.addEventListener("keydown", (s) => {

    // Only run on mobile screens
    if (window.innerWidth >= 768) return;

    if (s.ctrlKey && s.key.toLowerCase() === "s") {
        s.preventDefault();
        phoneSearchBtn.click();

        setTimeout(() => {
            searchInput.focus();
        }, 0);
    }

});



// filer buttons
const searchBtns = document.querySelectorAll(".searchBtn");

searchBtns.forEach(btn => {

    btn.addEventListener("click", () => {

        const activeInput = [...inputs].find(input => input.offsetParent !== null);

        filterVideos(activeInput.value);

    });

});

//voice
const voicePopup = document.getElementById("voicePopup");
const voiceBtn = document.getElementById("voiceBtn");
const searchInput = document.getElementById("searchInput");
const recognition = new webkitSpeechRecognition();

recognition.lang = "en-US";
recognition.continuous = false;
recognition.interimResults = false;

voiceBtn.addEventListener("click", () => {

    voicePopup.classList.remove("hidden");

    recognition.start();

});

recognition.onresult = (event) => {

    const text = event.results[0][0].transcript;

    inputs.forEach(input => {
        input.value = text;
    });


};

const closeVoice = document.getElementById("closeVoice");
closeVoice.addEventListener("click", () => {
    voicePopup.classList.add("hidden");
    recognition.stop();
});
recognition.onend = () => {
    voicePopup.classList.add("hidden");
};

recognition.onerror = () => {
    voicePopup.classList.add("hidden");
};



// spacer spacer spacer spacer spacer spacer spacer spacer spacer spacer
const themeBtn = document.getElementById('themeBtn');

// const hour = new Date().getHours();
// document.body.insertAdjacentHTML(
//     "afterbegin",
//     `<h1>Current Hour: ${hour}</h1>`
// );

function updateTheme() {

    const hour = new Date().getHours();

    if (hour >= 18 || hour < 6) {
        document.documentElement.classList.add('dark');
    } else {
        document.documentElement.classList.remove('dark');
    }
}

updateTheme();

//  برسی در هر ثانیه
setInterval(updateTheme, 60000);

// Manual toggle
themeBtn.addEventListener('click', () => {
    document.documentElement.classList.toggle('dark');
});




// spacer spacer spacer spacer spacer spacer spacer spacer spacer spacer
const videoContainer = document.getElementById("videoContainer");
const offlineMessage = document.getElementById("offlineMessage");

function checkConnection() {

    if (!videoContainer || !offlineMessage) return;

    if (navigator.onLine) {
        videoContainer.classList.remove("hidden");
        offlineMessage.classList.add("hidden");
    } else {
        videoContainer.classList.add("hidden");
        offlineMessage.classList.remove("hidden");
    }
}

checkConnection();

window.addEventListener("online", checkConnection);
window.addEventListener("offline", checkConnection);

//like section

document.querySelectorAll(".reaction").forEach(reaction => {

    const likeBtn = reaction.querySelector(".likeBtn");
    const dislikeBtn = reaction.querySelector(".dislikeBtn");

    const likeIcon = likeBtn.querySelector(".likeIcon");
    const dislikeIcon = dislikeBtn.querySelector(".dislikeIcon");

    const likeCount = likeBtn.querySelector(".likeCount");

    let liked = false;
    let disliked = false;

    likeBtn.addEventListener("click", () => {

        if (!liked) {
            liked = true;

            likeIcon.classList.replace("fa-regular", "fa-solid");
            likeIcon.classList.add("text-blue-600");

            likeCount.textContent = Number(likeCount.textContent) + 1;

            if (disliked) {
                disliked = false;
                dislikeIcon.classList.replace("fa-solid", "fa-regular");
                dislikeIcon.classList.remove("text-blue-600");
            }

        } else {
            liked = false;

            likeIcon.classList.replace("fa-solid", "fa-regular");
            likeIcon.classList.remove("text-blue-600");

            likeCount.textContent = Number(likeCount.textContent) - 1;
        }

    });

    dislikeBtn.addEventListener("click", () => {

        if (!disliked) {
            disliked = true;

            dislikeIcon.classList.replace("fa-regular", "fa-solid");
            dislikeIcon.classList.add("text-blue-600");

            if (liked) {
                liked = false;

                likeIcon.classList.replace("fa-solid", "fa-regular");
                likeIcon.classList.remove("text-blue-600");

                likeCount.textContent = Number(likeCount.textContent) - 1;
            }

        } else {
            disliked = false;

            dislikeIcon.classList.replace("fa-solid", "fa-regular");
            dislikeIcon.classList.remove("text-blue-600");
        }

    });

});


//subscribe button
const subBtn = document.getElementById("subBtn");

let subscribed = false;

subBtn.addEventListener("click", () => {

    subscribed = !subscribed;

    if (subscribed) {

        subBtn.textContent = "Subscribed";
        subBtn.classList.remove("bg-black", "text-white");
        subBtn.classList.add("text-black", "bg-orange-400",);

    } else {

        subBtn.textContent = "Subscribe";

        subBtn.classList.remove("bg-orange-400", "text-black");
        subBtn.classList.add("bg-black", "text-white");

    }

});
const downloadBtn = document.getElementById("downloadBtn");
let download = false;
downloadBtn.addEventListener("click", () => {
    // downloadBtn.textContent = "Downloading";
    // downloadBtn.classList.add("bg-orange-400");
    download = !download;
    if (download) {
        downloadBtn.textContent = "Downloading...";
        downloadBtn.classList.add("bg-orange-400");
    } else {
        downloadBtn.textContent = "Download";
        downloadBtn.classList.remove("bg-orange-400");
        download = true;
    }
});


// watch page id 
