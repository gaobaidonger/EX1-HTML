const role_name_words = [
    { original: "luffy", scrambled: "flyfu" },
    { original: "doraemon", scrambled: "erooanmd" },
    { original: "shinchan", scrambled: "nnhcihas" },
    { original: "pikachu", scrambled: "chaikpu" }
];

let now_Index = 0;

const scrambledWordEl = document.getElementById("scrambledWord");
const answerEl = document.getElementById("answer");
const messageEl = document.getElementById("message");
const wordImageEl = document.getElementById("wordImage");
const checkBtn = document.getElementById("checkBtn");
const newWordBtn = document.getElementById("newWordBtn");

function loadNewWord() {
    now_Index = Math.floor(Math.random() * role_name_words.length);
    scrambledWordEl.innerText = role_name_words[now_Index].scrambled;
    
    answerEl.value = "";
    messageEl.innerText = "";
    wordImageEl.style.display = "none"; 
}

function checkAnswer() {
    let userGuess = answerEl.value.toLowerCase();
    let correctWord = role_name_words[now_Index].original;

    if (userGuess === correctWord) {
        messageEl.innerText = "Bingo! You got it!";
        messageEl.style.color = "green";
        
        wordImageEl.src = "assets/" + correctWord + ".png"; 
        wordImageEl.style.display = "block"; 
    } else {
        messageEl.innerText = "Oops! keep trying!";
        messageEl.style.color = "red";
        wordImageEl.style.display = "none";
    }
}

checkBtn.addEventListener("click", checkAnswer);
newWordBtn.addEventListener("click", loadNewWord);

loadNewWord();