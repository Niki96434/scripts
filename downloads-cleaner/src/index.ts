import { readdir } from 'node:fs/promises' // почему промисы..

async function sortFilesByDate() {
  try {
    const path = './../downloads-cleaner/'
    const files = await readdir(path, {
      recursive: true
    })

    console.log(files)
  } catch (err) {
    console.log(err)
  }
}

sortFilesByDate()
