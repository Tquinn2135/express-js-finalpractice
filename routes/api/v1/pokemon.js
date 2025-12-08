
const router = require('express').Router()
const { getCollection, ObjectId } = require('../../../dbconnect')

let collection = null
const getPokemon = async () => {
    if (!collection) collection = await getCollection('PokemonAPI', 'Pokemon')
    return collection
}

router.get('/byId/:id', async (request, response) => {
    const { id } = request.params
    const collection = await getPokemon()
    const found = await collection.findOne({ _id: new ObjectId(id) })
    if (found) response.send(found)
    else response.send({ error: { message: `Could not find pokemon with id: ${id}` }})
})

//gets all pokemon from the database
router.get('/', async (_, response) => {
    const collection = await getPokemon()
    const found = await collection.find({}).toArray()
    response.send(found)
})

//get pokemon by Name
router.get('/byName/:name', async (request, response) => {
    const { name } = request.params
    const collection = await getPokemon()
    const regexp = new RegExp(`^${name}`, 'i')
    const found = await collection.findOne({ name: regexp })
    if (found) response.send(found)
    else response.send({ error: { message: `Could not find pokemon with name: ${name}` }})
})


router.get('/random', async (_, response) => {

     const collection = await getPokemon()
    const count = await collection.countDocuments()
    const number = Math.floor(Math.random() * count) + 1
    const found = await collection.findOne({ "number": parseInt(number) })
    if (found) response.send(found)
    else response.send({ error: { message: `Could not find pokemon with number: ${number}` }})
})

router.post('/add', async (request, response) => {
    const { number, name, type } = request.body
    const collection = await getPokemon()
    const { acknowledged, insertedId } = await collection.insertOne({ number, name, type })
    response.send({ acknowledged, insertedId })
})

router.get('/:number', async (request, response) => {
    const { number } = request.params
    const collection = await getPokemon()
    const found = await collection.findOne({ "number": parseInt(number) })
    if (found) response.send(found)
    else response.send({ error: { message: `Could not find pokemon with number: ${number}` }})
})


router.get('/random/:type', async (request, response) => {
    const { type } = request.params
    const collection = await getPokemon()
    const foundOfType = await collection.find({ "type": type }).toArray()
    const count = foundOfType.length
    if (count === 0) response.send({ error: { message: `Could not find pokemon with type: ${type}` }})
    const number = Math.floor(Math.random() * count)
    response.send(foundOfType[number])
})

module.exports = router