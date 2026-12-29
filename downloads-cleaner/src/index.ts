import { readdir, stat, mkdir, rename } from 'node:fs/promises'
import os from 'node:os'
import path from 'node:path'
// import { createReadStream } from 'node:fs'

async function sortFilesByDate() {
  try {
    const downloadsPath = path.join(os.homedir(), 'Downloads') // добавить возможность задавать самому директорию, в которой находятся загрузки
    const entries = await readdir(downloadsPath, {
      withFileTypes: true,
      recursive: true
    })
    const currentDate = new Date();

    const archivePath = path.join(os.homedir(), 'archives')
    for (const entry of entries) {
      const filePath = path.join(entry.parentPath, entry.name)
      const fileInfo = await stat(filePath)

      if (!fileInfo.isFile()) continue
      const fileYear = fileInfo.atime.getFullYear()
      const fileMonth = fileInfo.atime.getMonth()
      const diffYears = currentDate.getFullYear() - fileYear
      const diffMonths = diffYears * 12 + currentDate.getMonth() - fileMonth

      if (diffMonths < 1) continue
      const targetDir = path.join(archivePath, `${fileYear}-${fileMonth + 1}`)
      await mkdir(targetDir, { recursive: true })
      console.log(`created ${targetDir}`)

      await rename(filePath, path.join(targetDir, entry.name))
      console.log(`${entry.name} moved`)

      // сжимаем потоком файлы
      /*
      const stream = createReadStream(filePath, { start: 1, end: 30 })

      stream.on('data', (chunk: Buffer)=> {
        console.log(chunk.toString())
      })

      stream.on('end', () => {
        console.log('чтение завершилось')
      })
      */
    }
  } catch (err) {
    console.log(err)
  }
}

sortFilesByDate()
