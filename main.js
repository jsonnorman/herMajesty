/*
    Define a function with a single parameter. When the function
    is invoked, an argument is required.
*/

const tributeChest = []
const queens = []

const createQueen = (queenId, queenName) => {
    const queenObject = {
        id: queenId,
        name: queenName
    }
    queens.push(queenObject)
}
createQueen(1, "Trinity Terry")
createQueen(2, "Judy Norman")
createQueen(3, "Cindy Lou Who")
createQueen(4, "Megan Fox")

const hailTheQueen = (nameString) => {
    return `Hail Her Majesty, ${nameString}.`
}

for (const queen of queens) {
    const hailMessage = hailTheQueen(queen.name)
    console.log(hailMessage)
}

const payTribute = (tributeId, tributeDescription, queenId) => {
    const tribute = {
        id: tributeId,
        description: tributeDescription,
        queenId: queenId
    }

    tributeChest.push(tribute)
}

payTribute(1, "Barrel of wine", 2)
payTribute(2, "Silk", 1)
payTribute(3, "Bushel of oranges", 3)
payTribute(4, "Ten gold coins", 4)


for (const queen of queens) {
    for (const tribute of tributeChest) {
        if (tribute.queenId === queen.id) {
            console.log(`${queen.name} has received a tribute of ${tribute.description}.`)
        }

    }
}
