// console.log('App!')
const express = require('express')
const config = require('config')
const mongoose = require('mongoose')
const path = require('path')

const app = express()

app.use(express.json({ extened: true})) // new — парсить JSON з body

app.use('/api/auth', require('./routes/auth.routes'))
app.use('/api/link', require('./routes/link.routes'))
app.use('/t/', require('./routes/redirect.routes'))

const PORT = config.get('port') || 5000

mongoose.set('strictQuery', true)

if (process.env.NODE_ENV === 'production') {
  app.use('/', express.static(path.join(__dirname, 'client', 'build')))

  app.get('*', (req, res) => {
    res.sendFile(path.resolve(__dirname, 'client', 'build', 'index.html'))
  })
}

async function start() {
  try {
    const uri = config.get('mongoUri')
    if (!uri) {
      throw new Error('mongoUri is not set in config')
    }

    await mongoose.connect(uri)

    app.listen(PORT, () => {
      console.log(`App has been started on port ${PORT}.`)
    });
  } catch (e) {
    console.log('Server error:', e.message)
    process.exit(1)
  }
}

start()
