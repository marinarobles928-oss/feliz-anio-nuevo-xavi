const stars = document.querySelectorAll(".star");
const prompt = document.getElementById("prompt");
const starsBox = document.getElementById("stars");
const card = document.getElementById("message-card");
const messageText = document.getElementById("message-text");
const nextButton = document.getElementById("next-message");
const finalLetter = document.getElementById("final-letter");
const restart = document.getElementById("restart");

const messages = [
  "Quiero que sepas que me alegra haberte encontrado en este camino. Hay personas que, sin hacer demasiado ruido, consiguen hacer más bonitos algunos momentos. Tú eres una de ellas. 💗",
  "No quiero apresurar nada ni llenar de expectativas lo que vamos compartiendo. Me gusta que las cosas vayan despacito, con tranquilidad, sinceridad y cariño; que cada momento encuentre su propio ritmo. ✨",
  "Deseo que este año te trate bonito: que tengas motivos para reír, fuerzas para tus retos y personas con quienes puedas sentirte en confianza. Y recuerda que puedes contar conmigo para escucharte y apoyarte, sin presiones. 🌷",
  "Y sí, mi gatito, también te deseo muchos abrazos de esos que se sienten incluso en la distancia, días tranquilos y un montón de razones para sonreír. Que nunca te falten sueños ni ilusión. 🐾💞"
];

let current = 0;

function showFirstMessage() {
  prompt.textContent = "🌟 ¡Encontraste tu estrella! Hay unos mensajitos para ti.";
  starsBox.classList.add("hidden");
  card.classList.remove("hidden");
  messageText.textContent = messages[current];
}

stars.forEach((button) => button.addEventListener("click", showFirstMessage));

nextButton.addEventListener("click", () => {
  current += 1;
  if (current < messages.length) {
    messageText.textContent = messages[current];
  } else {
    card.classList.add("hidden");
    finalLetter.classList.remove("hidden");
    prompt.textContent = "🎆 Tu último deseo para comenzar el año.";
    restart.classList.remove("hidden");
  }
});

restart.addEventListener("click", () => {
  current = 0;
  finalLetter.classList.add("hidden");
  card.classList.add("hidden");
  restart.classList.add("hidden");
  starsBox.classList.remove("hidden");
  stars.forEach((star) => { star.disabled = false; });
  prompt.textContent = "🎮 Misión: elige una estrella para descubrir tus deseos.";
});
