// Question Bank

const questionBank = [
{
question:"What does HTML stand for?",
a:"Hyper Text Markup Language",
b:"Home Tool Markup Language",
c:"Hyper Transfer Markup Language",
d:"High Text Machine Language",
correct:"a"
},
{
question:"Which language styles web pages?",
a:"Java",
b:"Python",
c:"CSS",
d:"C++",
correct:"c"
},
{
question:"Which company created JavaScript?",
a:"Microsoft",
b:"Google",
c:"Netscape",
d:"Apple",
correct:"c"
},
{
question:"Which symbol is used for comments in JavaScript?",
a:"#",
b:"//",
c:"<!-- -->",
d:"**",
correct:"b"
},
{
question:"Which method selects an element by ID?",
a:"querySelector",
b:"getElementsByClassName",
c:"getElementById",
d:"innerHTML",
correct:"c"
},
{
question:"Which keyword declares a variable?",
a:"let",
b:"loop",
c:"print",
d:"int",
correct:"a"
},
{
question:"Which HTML tag creates a hyperlink?",
a:"<img>",
b:"<a>",
c:"<link>",
d:"<href>",
correct:"b"
},
{
question:"Which CSS property changes text color?",
a:"font",
b:"background",
c:"text",
d:"color",
correct:"d"
},
{
question:"Which operator is used for equality?",
a:"==",
b:"=",
c:"===",
d:"Both A and C",
correct:"d"
},
{
question:"Which HTML tag inserts an image?",
a:"<image>",
b:"<img>",
c:"<picture>",
d:"<src>",
correct:"b"
},
{
question:"What does CSS stand for?",
a:"Creative Style Sheets",
b:"Computer Style Sheets",
c:"Cascading Style Sheets",
d:"Colorful Style Sheets",
correct:"c"
},
{
question:"Which event occurs on button click?",
a:"hover",
b:"change",
c:"click",
d:"submit",
correct:"c"
},
{
question:"Which function displays output in console?",
a:"print()",
b:"display()",
c:"console.log()",
d:"show()",
correct:"c"
},
{
question:"Which loop repeats while condition is true?",
a:"for",
b:"while",
c:"foreach",
d:"repeat",
correct:"b"
},
{
question:"Which data type stores true/false?",
a:"Boolean",
b:"String",
c:"Number",
d:"Array",
correct:"a"
},
{
question:"Which keyword creates a function?",
a:"method",
b:"func",
c:"function",
d:"define",
correct:"c"
},
{
question:"Which array method adds an item?",
a:"push()",
b:"pop()",
c:"shift()",
d:"slice()",
correct:"a"
},
{
question:"Which HTML tag creates a paragraph?",
a:"<text>",
b:"<paragraph>",
c:"<p>",
d:"<para>",
correct:"c"
},
{
question:"Which symbol is used for multiplication?",
a:"+",
b:"*",
c:"/",
d:"%",
correct:"b"
},
{
question:"JavaScript is a _____ language.",
a:"Styling",
b:"Programming",
c:"Database",
d:"Markup",
correct:"b"
}
];

// Shuffle Function

function shuffle(array){
    for(let i=array.length-1;i>0;i--){
        const j=Math.floor(Math.random()*(i+1));
        [array[i],array[j]]=[array[j],array[i]];
    }
    return array;
}

// Random 5 Questions

let quizData = shuffle([...questionBank]).slice(0,5);

const questionEl=document.getElementById("question");
const answerEls=document.querySelectorAll("input[name='answer']");
const a_text=document.getElementById("a_text");
const b_text=document.getElementById("b_text");
const c_text=document.getElementById("c_text");
const d_text=document.getElementById("d_text");
const submitBtn=document.getElementById("submit");

let currentQuiz=0;
let score=0;

loadQuiz();

function loadQuiz(){

    deselectAnswers();

    const currentData=quizData[currentQuiz];

    questionEl.innerText=currentData.question;
    a_text.innerText=currentData.a;
    b_text.innerText=currentData.b;
    c_text.innerText=currentData.c;
    d_text.innerText=currentData.d;
}

function deselectAnswers(){
    answerEls.forEach(answer=>{
        answer.checked=false;
    });
}

function getSelected(){

    let answer;

    answerEls.forEach(ans=>{
        if(ans.checked){
            answer=ans.id;
        }
    });

    return answer;
}

submitBtn.addEventListener("click",()=>{

    const answer=getSelected();

    if(!answer){
        alert("Please select an answer.");
        return;
    }

    if(answer===quizData[currentQuiz].correct){
        score++;
    }

    currentQuiz++;

    if(currentQuiz<quizData.length){
        loadQuiz();
    }
    else{

        document.getElementById("quiz-box").innerHTML=`
        <h2>Quiz Finished!</h2>
        <h3>Your Score: ${score}/${quizData.length}</h3>
        <button onclick="restartQuiz()">Play Again</button>
        `;
    }
});

function restartQuiz(){

    quizData = shuffle([...questionBank]).slice(0,5);

    currentQuiz = 0;
    score = 0;

    loadQuiz();

    location.reload();
}