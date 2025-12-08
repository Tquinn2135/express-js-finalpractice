
const { error } = require('console')
const express = require('express')
//listener
const app = express()
//port
const port = 3010

const pokemon = [
     { id: 1, name: 'Bulbasaur', type: 'Grass' },
     { id: 2, name: 'Ivysaur', type: 'Grass' },
     { id: 3, name: 'Venusaur', type: 'Grass' },
     { id: 4, name: 'Charmander', type: 'Fire' },
     { id: 5, name: 'Charmeleon', type: 'Fire' },
     { id: 6, name: 'Charizard', type: 'Fire' },
     { id: 7, name: 'Squirtle', type: 'Water' },
     { id: 8, name: 'Wartortle', type: 'Water' },
     { id: 9, name: 'Blastoise', type: 'Water' }
]

//middleware to parse json body
app.use(express.json())

//allow us to respond wit static webpages
app.use(express.static('public'))

//attach endpoints
app.use(require('./routes/static'))

app.get('/api/v1/pokemon/random', (req, res) => {
     const r = Math.floor(Math.random()* 9)
     res.send(pokemon[r])
})

app.post('/api/v1/pokemon/add', (req, res) => {
     const { id, name, type } = req.body
     console.log({ id, name, type })

     const found = pokemon.find(p => p.id.toString() === id.toString())
     if(found) res.send({error: {message: `Pokemon with the id:${id} already exists!`}}) 
          else pokemon.push({ id, name, type })
     res.send('testing')

})

app.get('/api/v1/pokemon/:id', (req, res) => {
     const { id } = req.params
     const found = pokemon.find(p => p.id.toString() === id)
     if(found) res.send(found)
     else res.send({error: { message: `Could not find pokemon with id: ${id}`}})
})

app.get('/api/v1/pokemon/random/:type', (req, res) => {
     const { type } = req.params
     const found = pokemon.filter(p => p.type.toLowerCase() === type.toLowerCase())
     const r = Math.floor(Math.random()* found.length)
     if(found.length > 0) res.send(found[r])
          else res.send({error: { message: `Could not find pokemon with type: ${type}`}})
})

app.listen(port, () => console.log(`http://localhost:${port}/`))


/* app.get('/test', (req, res) => {
     res.send(`Hello from test route!`)
})

app.get('/api/v1/random', (req, res) => {
     const randomNumber = Math.floor(Math.random()* 10)
     res.send({ randomNumber })
})*/