// ==========================================
// 1. מנגינת רקע עם טעינת העמוד + כפתור שליטה
// ==========================================
const bgMusic = new Audio("sounds/junglesound.mp3");
bgMusic.loop = true;
bgMusic.volume = 0.15;

const musicButton = document.getElementById("musicButton");
let isPlaying = false;

// ניסיון להפעיל מנגינת רקע אוטומטית בטעינת הדף
window.addEventListener("load", function () {
  bgMusic.play()
    .then(function () {
      // הדפדפן אפשר ניגון אוטומטי
      isPlaying = true;
      musicButton.textContent = "Pause Jungle Music";
      musicButton.classList.add("playing");
    })
    .catch(function () {
      // הדפדפן חסם ניגון אוטומטי - הכפתור נשאר על מצב Play
      isPlaying = false;
      musicButton.textContent = "Play Jungle Music";
    });
});

// שליטה דרך כפתור מוזיקת הרקע (Play / Pause)
musicButton.addEventListener("click", function () {
  if (isPlaying) {
    bgMusic.pause();
    isPlaying = false;
    musicButton.textContent = "Play Jungle Music";
    musicButton.classList.remove("playing");
  } else {
    bgMusic.play();
    isPlaying = true;
    musicButton.textContent = "Pause Jungle Music";
    musicButton.classList.add("playing");
  }
});

// ==========================================
// 2. האזנה ללחיצות עכבר על כל 8 הכפתורים
// ==========================================
const animalButtons = document.querySelectorAll(".animal");

for (let i = 0; i < animalButtons.length; i++) {
  animalButtons[i].addEventListener("click", function () {
    const buttonInnerHTML = this.innerHTML.trim().toLowerCase();
    makeSound(buttonInnerHTML);
    buttonAnimation(buttonInnerHTML);
  });
}

// ==========================================
// 3. האזנה ללחיצות מקלדת
// ==========================================
document.addEventListener("keydown", function (event) {
  const keyPressed = event.key.toLowerCase();
  makeSound(keyPressed);
  buttonAnimation(keyPressed);
});

// ==========================================
// 4. השמעת הסאונד המתאים (מאפשר לקולות לעלות אחד על השני!)
// ==========================================
function makeSound(key) {
  switch (key) {
    case "b":
      new Audio("sounds/BibiSound.m4a").play();
      break;

    case "m":
      new Audio("sounds/MiriSound.m4a").play();
      break;

    case "n":
      new Audio("sounds/BenetSound.m4a").play();
      break;

    case "l":
      new Audio("sounds/LapidSound.m4a").play();
      break;

    case "y":
      new Audio("sounds/YairgSound.m4a").play();
      break;

    case "i":
      new Audio("sounds/ItamarbSound.m4a").play();
      break;

    case "a":
      new Audio("sounds/AvigdorSound.m4a").play();
      break;

    case "t":
      new Audio("sounds/gotlibSound.m4a").play();
      break;

    default:
alert("No such joke type!");  }
}

// ==========================================
// 5. אנימציית לחיצה על הכפתור הפעיל
// ==========================================
function buttonAnimation(currentKey) {
  // רשימת המקשים החוקיים באתר (כדי למנוע שגיאות Console על תווים מיוחדים כמו \ או .)
  const validKeys = ["b", "m", "n", "l", "y", "i", "a", "t"];

  if (validKeys.includes(currentKey)) {
    const activeButton = document.querySelector("." + currentKey);

    if (activeButton) {
      activeButton.classList.add("pressed");

      // אלמנט שלא נלמד בכיתה: setTimeout
      // פונקציה המשהה הרצה של קטע קוד לפרק זמן מוגדר (כאן 150 אלפיות השנייה)
      // ומשמשת כאן להסרת הקלאס פרסס- שנותנת את אפקט הלחיצה
      //  כדי להחזיר את הכפתור לגודלו הרגיל אחרי הלחיצה.
      setTimeout(function () {
        activeButton.classList.remove("pressed");
      }, 150);
    }
  }
}