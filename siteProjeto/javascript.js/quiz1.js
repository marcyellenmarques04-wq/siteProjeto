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
        message += " Parabéns, você é um expert em o Senhor dos Anéis! 🏆"
        confetti({
            particleCount: 250,
            spread: 150
        });
        break;
        case performance >= 70:
        message += "Muito bom, você tem um ótimo conhecimento sobre o Senhor dos Anéis!"
        break;
    case performance >= 40:
        message += " Bom trabalho, mas você pode melhorar!"
        break;
    default:
        message += " Não desanime, continue estudando!"
 }

 $questionsContainer.innerHTML = 
 `

 <p class="result">
     Resultado: Você acertou ${totalCorrect} de ${totalQuestion} perguntas!
    <span> ${message}.<span/>
 </p>
 <button onclick="window.location.reload()" class="button">
    Refazer Quiz
 </button>
 `
}










// criando um array de objetos para armazenar as perguntas e respostas do quiz

const questions = [
    {
        question: 'Quantos anéis foram criados e para quem foram dados ?',
        answers: [
            { text: '3 (elfos), 7 (anões), 2 (homens) ', correct: false },
            { text: '2 (elfos), 5 (anões), 1 (homens) ', correct: false },
            { text: '7 (anões), 5 (homens) e 1 que sauron criou para si', correct: false },
            { text: '3 (elfos), 7 (anões), 9 (homens) e 1 que sauron criou para si', correct: true },
        ]
    },
    {
        question: 'Quantos anos o anel de sauron ficou no fundo do lago?',
        answers: [
            { text: '1500 anos', correct: false },
            { text: '1000 anos', correct: false },
            { text: '2500 anos', correct: true },
            { text: '3000 anos', correct: false },
        ]
    },
    {
        question: 'Qual era o nome original de Gollum antes de ser corrompido pelo anel?', 
        answers: [
            { text: 'Sméagol', correct: true},
            { text: 'Saruman', correct: false },
            { text: 'Grima', correct: false },
            { text: 'Sempre foi Gollum', correct: false },
        ]
    },
     {
        question: 'Qual era o nome da joia que Thorin mais desejava encontrar dentro do tesouro de Erebor?', 
        answers: [
            { text: 'Palantíri', correct: false},
            { text: 'Lothlórien', correct: false },
            { text: 'Andúril', correct: false },
            { text: 'Arken', correct: true },
        ]
    },
    {
        question: 'Qual o nome do lago onde o anel ficou perdido?', 
        answers: [
            { text: 'rio Anduin', correct: true },
            { text: 'rio Entágua', correct: false },
            { text: 'rio Brandevin', correct: false },
            { text: 'rio Bruinen', correct: false },
        ]
    },
    {
        question: 'Com qual objetivo se inicia a jornada do hobbit com os anões e com gandolf?', 
        answers: [
            { text: 'Derrubar o trono de Sauron', correct: false },
            { text: 'Recuperar a joia arken e a montanha solitária', correct: true },
            { text: 'Matar smaug e conquistar seu tesouro', correct: false },
            { text: 'Derrotar sauron e roubar o anel', correct: false },
        ]
    },
    {
        question: 'Qual os poderes que o anel proporciona?', 
        answers: [
            { text: 'Diminuir a velocidade do mundo atual e criar ilusões', correct: false },
            { text: 'Invisibilidade e força', correct: false },
            { text: 'Desloca o usuário para "outro mundo"; ele fica invisível para os homens', correct: true},
            { text: 'Velocidade e Levitar objetos', correct: false },
        ]
    },
    {
        question: 'Onde bilbo encontra o anel?', 
        answers: [
            { text: 'Na batalha contra smaug', correct: false },
            { text: 'Em um labirinto ', correct: false },
            { text: 'Em uma caverna onde smeagol o perde', correct: true },
            { text: 'No fundo do lago onde o anel ficou perdido', correct: false },
        ]
    },
    {
        question: 'Qual o nome da adaga de bilbo a qual brilha azul quando orcs estão por perto?', 
        answers: [
            { text: 'Andúril', correct: false},
            { text: 'Ferroa', correct: true },
            { text: 'Glamdring', correct: false },
            { text: 'Orcrist', correct: false },
        ]
    },
    {
        question: 'Quais itens gandolf da entrega para thorin para ajuda-lo em sua jornada?', 
        answers: [
            { text: 'Uma adaga e um arco e flecha', correct: false},
            { text: 'Mapa de Thrór e Chave de Prata', correct: true },
            { text: 'Pedras videntes e Tônico magico', correct: false },
            { text: 'Mapa de Thrór e um cajado', correct: false },
        ]
    }



]