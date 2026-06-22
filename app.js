const pokemon = require('./data.js');

const game = {
  party: [],
  gyms: [
    { location: "Pewter City", completed: false, difficulty: 1 },
    { location: "Cerulean City", completed: false, difficulty: 2 },
    { location: "Vermilion City", completed: false, difficulty: 3 },
    { location: "Celadon City", completed: false, difficulty: 4 },
    { location: "Fuchsia City", completed: false, difficulty: 5 },
    { location: "Saffron City", completed: false, difficulty: 6 },
    { location: "Cinnabar Island", completed: false, difficulty: 7 },
    { location: "Viridian City", completed: false, difficulty: 8 },
  ],
  items: [
    { name: "potion", quantity: 4 },
    { name: "pokeball", quantity: 8 },
    { name: "rare candy", quantity: 99 },
  ],
}

game.difficulty = "Easy"
game.party.push(pokemon[0]) 
game.party.push(pokemon[5])
game.party.push(pokemon[7])
game.party.push(pokemon[9])



for(let i=0; i <game.gyms.length; i++){
    if (game.gyms[i].difficulty<3)
    {
        game.gyms[i].completed = true
    }
}
game.party.splice(0, 1, pokemon[1])


// An important note, this is just as requested to where we have reached while we were solving it during the class
//My teammate is Zuhair 