import chalk from 'chalk'
import express from 'express'
const app = express()
const port = 3000

app.get('/', (req, res) => {
  console.log(chalk.blue('Hello world!'))
  res.send('Hello World!')
})

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`)
})
