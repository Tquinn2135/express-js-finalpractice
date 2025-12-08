
const { error } = require('console')
const path = require('path')
const router = require('express').Router()

const root = path.join(__dirname, '..', 'public')

//updated the root route to serve a html file
router.get('/', (req, res) => {
     res.sendFile('index.html', { root })
})

router.get('/pokemon/:id', (req, res) => {
     res.sendFile('index.html', { root })
})

router.get('/type/:type', (req, res) => {
     res.sendFile('index.html', { root })
})

module.exports = router