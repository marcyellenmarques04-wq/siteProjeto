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
    case performance >= 80:
        message += " Parabéns, você é um expert em o Senhor dos Anéis! 🏆 "
        confetti({
            particleCount: 250,
            spread: 150
        });
        break;
        case performance >= 70:
        message += "Muito bom, você tem um ótimo conhecimento sobre o Senhor dos Anéis!"
        break;
    case performance >= 40:
        message += " Bom trabalho, mas você pode melhorar! 😟"
        break;
    default:
        message += " Não desanime, continue estudando! 😢"
        
 }

 $questionsContainer.innerHTML = 
 `

 <p class="result">
     Resultado: Você acertou ${totalCorrect} de ${totalQuestion} perguntas!
    <span> ${message} </span>
 </p>
 <button onclick="window.location.reload()" class="button">
    Refazer Quiz
 </button>
 `
}










// criando um array de objetos para armazenar as perguntas e respostas do quiz

const questions = [
    {
        question: 'A Sociedade do Anel é formada por 9 integrantes',
        answers: [
            { text: 'Verdadeiro', correct: true },
            { text: 'Falso', correct: false },
        ]
    },
    {
        question: 'Galadriel governa Valfenda (Rivendell)',
        answers: [
            { text: 'Verdadeiro', correct: false },
            { text: 'Falso', correct: true },
        ]
    },
    {
        question: 'Gandalf derrota um Balrog em Moria.', 
        answers: [
            { text: 'Verdadeiro', correct: true },
            { text: 'Falso', correct: false },
        ]
    },
     {
        question: 'O Um Anel foi forjado em Valinor, nas Terras Imortais', 
        answers: [
           { text: 'Verdadeiro', correct: false },
            { text: 'Falso', correct: true},
        ]
    },
    {
        question: 'Sauron foi o primeiro Senhor do Escuro de Arda.', 
        answers: [
            { text: 'Verdadeiro', correct: false },
            { text: 'Falso', correct: true },
        ]
        
    },
    {
        question: 'A Última Aliança uniu elfos e homens contra Sauron no fim da Segunda Era.', 
        answers: [
            { text: 'Verdadeiro', correct: true },
            { text: 'Falso', correct: false },
        ]
        
    },
    {
        question: 'Narsil foi a espada usada por Isildur para cortar o Anel da mão de Sauron.', 
        answers: [
            { text: 'Verdadeiro', correct: true },
            { text: 'Falso', correct: false },
        ]
        
    },
    {
        question: 'Gollum se chamava Sméagol antes de ser corrompido pelo Anel.', 
        answers: [
            { text: 'Verdadeiro', correct: true },
            { text: 'Falso', correct: false },
        ]
        
    },
    {
        question: 'Arwen é filha de Elrond.', 
        answers: [
            { text: 'Verdadeiro', correct: true },
            { text: 'Falso', correct: false },
        ]
        
    },
    {
        question: 'Os Nazgûl eram nove reis humanos corrompidos por Anéis de Poder.', 
        answers: [
            { text: 'Verdadeiro', correct: true },
            { text: 'Falso', correct: false },
        ]
        
    }



]