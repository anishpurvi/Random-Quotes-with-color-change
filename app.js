const generateQuoteBtn = document.getElementById("quoteBtn");
const quoteOutput = document.getElementById("quoteOutput");
const authorOutput = document.getElementById("authorOutput");

generateQuoteBtn.addEventListener("click", generateQuote);


const arrayOfQuotes = [

  {
    "quote": "Most people do not want freedom, they want comfort.",
    "author": "Friedrich Nietzsche"
  },
  {
    "quote": "The real power is not in controlling people, but in controlling what they are allowed to say.",
    "author": "George Orwell"
  },
  {
    "quote": "The ruling ideas of every age are the ideas of the ruling class.",
    "author": "Karl Marx"
  },
  {
    "quote": "Altruism is the doctrine that turns strength into guilt.",
    "author": "Ayn Rand"
  },
  {
    "quote": "People forgive the death of their father sooner than the loss of their property.",
    "author": "Niccolò Machiavelli"
  },
  {
    "quote": "Civilization is built on the repression of instinct.",
    "author": "Sigmund Freud"
  },
  {
    "quote": "Those who are too smart to engage in politics are punished by being governed by those who are not.",
    "author": "Plato"
  },
  {
    "quote": "If you want to know who rules over you, look at who you are not allowed to criticize.",
    "author": "Voltaire"
  },
  {
    "quote": "Every truth passes through ridicule and opposition before being accepted.",
    "author": "Arthur Schopenhauer"
  },
  {
    "quote": "When people get used to preferential treatment, equal treatment feels like oppression.",
    "author": "Thomas Sowell"
  },
  {
    "quote": "Man prefers to believe what he prefers to be true.",
    "author": "Francis Bacon"
  },
  {
    "quote": "One must still have chaos in oneself to give birth to a dancing star.",
    "author": "Friedrich Nietzsche"
  },
  {
    "quote": "The greatest deception men suffer is from their own opinions.",
    "author": "Leonardo da Vinci"
  },
  {
    "quote": "The more a man meditates upon good thoughts, the better will be his world.",
    "author": "Confucius"
  },
  {
    "quote": "We are not disturbed by things, but by the views we take of them.",
    "author": "Epictetus"
  },
  {
    "quote": "The price of apathy toward public affairs is to be ruled by evil men.",
    "author": "Plato"
  },
  {
    "quote": "Life is really simple, but we insist on making it complicated.",
    "author": "Confucius"
  },
  {
    "quote": "All of humanity's problems stem from man's inability to sit quietly in a room alone.",
    "author": "Blaise Pascal"
  },
  {
    "quote": "He who has a why to live can bear almost any how.",
    "author": "Friedrich Nietzsche"
  }


];

const attractiveColors = [
  "#1E293B", // slate blue-gray
  "#2563EB", // calm blue
  "#0F766E", // teal
  "#15803D", // green
  "#92400E", // amber-brown
  "#7C3AED", // purple
  "#BE123C", // crimson
  "#C2410C", // orange
  "#334155", // neutral dark gray
  "#0369A1"  // steel blue
];


function generateQuote() {
    let random = Math.floor(Math.random() * arrayOfQuotes.length);
    quoteOutput.innerHTML = `<span>${arrayOfQuotes[random].quote}</span>`;
    authorOutput.innerHTML = `<small>${arrayOfQuotes[random].author}</small>`;

    //change color
    let randomcolor = Math.floor(Math.random() * attractiveColors.length);
    quoteOutput.style.color = attractiveColors[randomcolor];
    authorOutput.style.color = attractiveColors[randomcolor];
     
    
}

