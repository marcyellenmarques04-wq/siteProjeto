//criando variáveis para acessar os elementos do DOM
// $startQuizButton é a variavel do botão que vai iniciar o quiz
const $startQuizButton = document.querySelector('.start-quiz');
const $questionsContainer = document.querySelector('.questions-container');
const $answerContainer = document.querySelector('.answers-container');
const $questionText = document.querySelector('.question');
const $nextQuestionButton = document.querySelector('.next-question');

// adicionando um evento toda vez que clicar no botão de iniciar quiz, ele vai chamar a função startQuiz
$startQuizButton.addEventListener('click', startQuiz);
$nextQuestionButton.addEventListener('click', displayNextQuestion);

let currentQuestionIndex = 0;
let totalCorrect = 0;


// a função startQuiz vai esconder o botão de iniciar quiz e mostrar o container de perguntas, além de chamar a função displayNextQuestion para mostrar a próxima pergunta
function startQuiz() {
   $startQuizButton.classList.add('hide');
   $questionsContainer.classList.remove('hide'),
   displayNextQuestion();

}
function displayNextQuestion() {
    resetState()
    if (currentQuestionIndex >= questions.length) {
        return finishQuiz()
       
    }

    $questionText.textContent = questions[currentQuestionIndex].question
    questions[currentQuestionIndex].answers.forEach(answer => { const newAnswer = document.createElement("button")
   
    newAnswer.classList.add("answer", "button")
    newAnswer.textContent = answer.text;

    if (answer.correct) {
        newAnswer.dataset.correct = answer.correct
       
    }
        $answerContainer.appendChild(newAnswer);

        newAnswer.addEventListener('click', selectAnswer)
})
}




function resetState() {
    while($answerContainer.firstChild) {
        $answerContainer.removeChild($answerContainer.firstChild)
    }
    //remove as classes de correto e incorreto para que a próxima pergunta não fique com o fundo verde ou vermelho
    document.body.removeAttribute("class")
    $nextQuestionButton.classList.add("hide")
}


function selectAnswer(event) {

    const ansewerClicked = event.target
    // faz com que ao acertar a resposta, o fundo da tela fique verde, e ao errar fique vermelho
    if (ansewerClicked.dataset.correct) {
        document.body.classList.add("correct")
        totalCorrect++
    }
    else {
        document.body.classList.add("incorrect")
    }
    // faz com que o usuario veja qual resposta ele clicou, se foi correta ou incorreta, e quais eram as outras opções
    document.querySelectorAll(".answer").forEach(button => {
        if (button.dataset.correct) {
            button.classList.add("correct")
        }
        else{
        button.classList.add("incorrect")
    }
    // faz com que o usuario não consiga clicar em mais de uma resposta
    button.disabled = true;
    })
    $nextQuestionButton.classList.remove("hide")
    currentQuestionIndex++;


}
function finishQuiz() {
 const totalQuestion = questions.length
 const performance = Math.floor(totalCorrect * 100 / totalQuestion)

 let message = ""
    switch (true) {
    case performance >= 90:
        message += " Parabéns, você é um expert em o Senhor dos Anéis!"
        break;
        case performance >= 80:
        message += "Muito bom, você tem um ótimo conhecimento sobre o Senhor dos Anéis!"
        break;
    case performance >= 50:
        message += " Bom trabalho, mas você pode melhorar!"
        break;
    default:
        message += " Não desanime, continue estudando!"
 }

 $questionsContainer.innerHTML =
 `

 <p class="result">
    Você acertou ${totalCorrect} de ${totalQuestion} perguntas!
    <span>Resultado: ${message}.<span/>
 </p>
 <button onclick="window.location.reload()" class="button">
    Refazer Quiz
 </button>
 `
}

//PERGUNTAS
const questions = [
    {
        question: 'Qual é a capital da França?',
        answers: [
            { text: 'Paris', correct: true },
            { text: 'Londres', correct: false },
            { text: 'Roma', correct: false },
            { text: 'Berlim', correct: false },
        ]
    },
    {
        question: 'Qual é a capital da Itália?',
        answers: [
            { text: 'Roma', correct: false },
            { text: 'Paris', correct: false },
            { text: 'Londres', correct: true },
            { text: 'Berlim', correct: false },
        ]
    },
    {
        question: 'Qual é a capital da Alemanha?',
        answers: [
            { text: 'Berlim', correct: false },
            { text: 'Paris', correct: false },
            { text: 'Roma', correct: false },
            { text: 'Londres', correct: true },
        ]
    },
    {
        question: 'Qual é a capital da Suecia?',
        answers: [
            { text: 'Berlim', correct: false },
            { text: 'Paris', correct: true },
            { text: 'Roma', correct: false },
            { text: 'Londres', correct: false },
        ]
    },
    {
        question: 'Qual é a capital da Suiça?',
        answers: [
            { text: 'Berlim', correct: false },
            { text: 'Paris', correct: true },
            { text: 'Roma', correct: false },
            { text: 'Londres', correct: false },
        ]
    },
    {
        question: 'Qual é a capital de Portugal?',
        answers: [
            { text: 'Berlim', correct: false },
            { text: 'Paris', correct: false },
            { text: 'Roma', correct: true },
            { text: 'Londres', correct: false },
        ]
    },
    {
        question: 'Qual é a capital do Brasil?',
        answers: [
            { text: 'Berlim', correct: false},
            { text: 'Paris', correct: true },
            { text: 'Roma', correct: false },
            { text: 'Londres', correct: false },
        ]
    }

]