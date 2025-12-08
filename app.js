
const { error } = require('console')
const express = require('express')
//listener
const app = express()
//port
const port = 3010


//middleware to parse json body
app.use(express.json())

//allow us to respond wit static webpages
app.use(express.static('public'))

//attach endpoints
app.use('/api/v1/pokemon', require('./routes/api/v1/pokemon'))
app.use(require('./routes/static'))

//start the server

app.listen(port, () => console.log(`http://localhost:${port}/`))


/* app.get('/test', (req, res) => {
     res.send(`Hello from test route!`)
})

app.get('/api/v1/random', (req, res) => {
     const randomNumber = Math.floor(Math.random()* 10)
     res.send({ randomNumber })
})*/