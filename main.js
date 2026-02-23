// // PROGRAMATION IMPERATIVE
// // creation d'un element à integrer dans le HTML
// //Je crée la balise qui m'interresse
// const resultElement = document.createElement("p")
// //Je lui ajoute une classe
// resultElement.classList.add("result")
// //du texte / html enfant
// resultElement.innerHTML = 'Compteur : <span id="count">0</span>'

// const decrementElement = document.createElement("button")
// decrementElement.classList.add("btn")
// decrementElement.id = "decrement"
// decrementElement.textContent = "-"

// const incrementElement = document.createElement("button")
// incrementElement.classList.add("btn")
// incrementElement.id = "increment"
// incrementElement.textContent = "+"

// //Je prépare mes ecouteurs d'evenements ainsi que leurs actions associés
// incrementElement.addEventListener("click", () => {
//   //je teste si mon eventListener fonctionne
//   console.log("increment")
//   //je récupère mon score de compteur via l'id
//   const countElement = document.getElementById("count")
//   // J'y ajoute 1 (en transformant la chaine de caractère récupérée en integer)
//   const newCount = Number(countElement.textContent) + 1

//   //Je souhaite afficher une alert sqi le compteur depasse 5
//   if (newCount > 5) {
//     //Je vérifie si mon erreur est déjà présente, pour ezviter les doublons
//     const errorAlreadyInDom = document.getElementById("error")
//     if (!errorAlreadyInDom) {
//       //Je crée la balise d'erreur
//       const errorElement = document.createElement("div")
//       errorElement.id = "error"
//       errorElement.textContent = "Vous avez cliqué + de 5 fois ! "
//       //Je l'ajoute au début de mon container app
//       document.getElementById("app").prepend(errorElement)
//     }
//   }
//   //J'écrase le contenu de mon compteur
//   countElement.textContent = newCount
// })

// decrementElement.addEventListener("click", () => {
//   console.log("decrement")
//   const countElement = document.getElementById("count")
//   const newCount = Number(countElement.textContent) - 1
//   countElement.textContent = newCount
// })

// //J'insere mes elements à l'interieur de mon HTML (grace à ma div id app)
// document
//   .getElementById("app")
//   .append(resultElement, decrementElement, incrementElement)

// VS
// PROGRAMATION DECLARATIVE
/**
 * Crée et configure un élément
 *
 * @param {string} tag La balise de l'élément à créer
 * @param {object} [attributes={}] La liste des attributs de l'élément
 * @returns {HTMLElement} L'élément configuré
 */
function configureElement(tag, attributes = {}) {
  //Je crée un element
  const element = document.createElement(tag)
  // J'y ajoute ses attributs
  Object.assign(element, attributes)
  //Je le retourne
  return element
}

const state = {
  count: 0,
}

function render() {
  //Je crée mon compteur
  const resultElement = configureElement("p", {
    className: "result",
    innerHTML: `Compteur : <span id="count">${state.count}</span>`,
  })
  //Je crée mon incrémenteur
  const incrementElement = configureElement("button", {
    id: "increment",
    className: "btn",
    textContent: "+",
  })
  //Je crée mon décrementeur
  const decrementElement = configureElement("button", {
    id: "decrement",
    className: "btn",
    textContent: "-",
  })

  incrementElement.addEventListener("click", () => {
    console.log("increment")
    //J'incremente mon compteur
    state.count++
    //Je relance ma vue mise à jour
    updateRender()
  })

  decrementElement.addEventListener("click", () => {
    console.log("decrement")
    //Je decremente mon compteur
    state.count--
    //Je relance ma vue mise à jour
    updateRender()
  })

  //Je crée une fonction qui va écraser et relancer ma vue (render)
  function updateRender() {
    document.getElementById("app").textContent = ""
    render()
  }

  //Je les affiche dans ma div app
  document
    .getElementById("app")
    .append(resultElement, decrementElement, incrementElement)
}

render()
