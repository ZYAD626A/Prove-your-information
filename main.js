let media = document.getElementById("videoPlayer");
let fileInput = document.getElementById("fileInput");
let startBtn = document.getElementById("startBtn");
let stopBtn = document.getElementById("stopBtn");
let resettBtn = document.getElementById("resetBtn");

/*====================================
save time points
====================================*/
// start point of the video
let startPoint = 0;
let quarterPoint;
let middlePoint;
let endPoint;
// repeating system

const repeatSettings = {
  stage1: 3,
  stage2: 2,
  stage3: 2,
};
let stage = 1;
let repeat = repeatSettings.stage1;

fileInput.addEventListener("change", function () {
  let file = this.files[0];
  let url = URL.createObjectURL(file);
  let result = document.querySelector(".result");

  if (file.type.startsWith("video")) {
    result.innerHTML = `
    <video id="videoPlayer" controls></video>
    `;
  } else if (file.type.startsWith("audio")) {
    result.innerHTML = `
    <audio id="videoPlayer" controls class=""></audio>
    <ul class="wave-menu">
  <li></li>
  <li></li>
  <li></li>
  <li></li>
  <li></li>
  <li></li>
  <li></li>
  <li></li>
  <li></li>
  <li></li>
</ul>

    `;
  } else {
    return;
  }

  repeat = repeatSettings.stage1;
  resetData();

  media = document.getElementById("videoPlayer");
  media.src = url;
  media.play();

  // when upload audio||video information
  media.addEventListener("loadedmetadata", function () {
    endPoint = media.duration;
    quarterPoint = endPoint / 4;
    middlePoint = endPoint / 2;

    // when upload audio||video start
    media.addEventListener("timeupdate", handleTimeUpdate);
  });
});

function handleTimeUpdate() {
  let current = media.currentTime;

  if (stage === 1 && current >= quarterPoint) {
    repeat--;

    if (repeat > 0) {
      media.currentTime = startPoint;
    } else {
      stage = 2;
      repeat = repeatSettings.stage2;
    }
  } else if (stage === 2 && current >= middlePoint) {
    repeat--;

    if (repeat > 0) {
      media.currentTime = quarterPoint;
    } else {
      stage = 3;
      repeat = repeatSettings.stage2;
    }
  } else if (stage === 3 && current >= endPoint) {
    repeat--;

    if (repeat > 0) {
      media.currentTime = middlePoint;
    } else {
      media.pause();
      document.querySelector(".wave-menu").remove();
      alert("finish");
    }
  }
}

function resetData() {
  stage = 1;
  startPoint = 0;
}

startBtn.addEventListener("click", () => {
  if (media) media.play();
});

stopBtn.addEventListener("click", () => {
  if (media) media.pause();
});

resettBtn.addEventListener("click", () => {
  if (media) {
    media.currentTime = startPoint;
    resetData();
  }
});
