let deckId
const newDeck = document.getElementById("new-deck")
const draw = document.getElementById("draw")
const cards = document.getElementById("cards")
const header = document.getElementById("header")
const text = document.getElementById("text")
let computerScore = 0
let playerScore = 0
const computerScoreEl = document.getElementById("computer-score")
const playerScoreEl = document.getElementById("player-score")


async function handleClick(){
    const resp = await fetch("https://apis.scrimba.com/deckofcards/api/deck/new/shuffle/")
    const data = await resp.json()
        deckId = data.deck_id
        text.textContent = `Remaining cards: ${data.remaining}`
}
newDeck.addEventListener("click", handleClick)

draw.addEventListener("click", 
    async function drawCards(){
     const resp = await fetch(`https://apis.scrimba.com/deckofcards/api/deck/${deckId}/draw/?count=2`)
     const data= await resp.json()
        cards.children[0].innerHTML = `
        <img src="${data.cards[0].image}" class="card"/>`
        cards.children[1].innerHTML = `
        <img src="${data.cards[1].image}" class="card"/>`
        const winnerText = winner(data.cards[0], data.cards[1])
        header.textContent = winnerText
        text.textContent = `Remaining cards: ${data.remaining}`
        if (data.remaining === 0 ){
            this.disabled = true
            if (computerScore > playerScore){
            header.textContent = `Computer winns the game! 😭`
            } else if (computerScore < playerScore){
            header.textContent = `You win the game! 🎉`
            }else{
            header.textContent = `It's a tie! 🤝 Let's play again`
            }
            }
    })

function winner(card1, card2){
    const valueOptions = ["2", "3", "4", "5","6", "7", "8", "9","10", "JACK", "QUEEN", "KING", "ACE"]
    const card1ValueIndex = valueOptions.indexOf(card1.value)
    const card2ValueIndex = valueOptions.indexOf(card2.value)

    if(card1ValueIndex > card2ValueIndex){
    computerScore ++
    computerScoreEl.textContent = `Computer Score: ${computerScore}`
    return `Computer winns! 😭`
    } else if(card1ValueIndex < card2ValueIndex){
    playerScore ++
    playerScoreEl.textContent = `Player Score: ${playerScore}`
    return `You win! 🎉`
    } else {
    return "Its a tie 🤝"
    }
}
