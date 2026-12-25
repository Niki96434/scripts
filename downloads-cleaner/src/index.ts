import { readdir, stat } from 'node:fs/promises'
import os from 'node:os'

async function sortFilesByDate() {
  try {
    const path = os.homedir() + '/' + 'Downloads'
    const entries = await readdir(path, {
      withFileTypes: true,
      recursive: true
    })
    const currentDate = new Date();

    for (const entry of entries) {
      const fileInfo = await stat(path + '/' + entry)

      if (fileInfo.isFile()) {
        const diffYears = currentDate.getFullYear() - fileInfo.atime.getFullYear()
        const diffMonths = diffYears * 12 + currentDate.getMonth() - fileInfo.atime.getMonth()

        if (diffMonths >= 1) {
          console.log('сжать файл и переместить в директорию /mdocs/archives/year-month')
          continue
        }
        continue
      }
    }
  } catch (err) {
    console.log(err)
  }
}

sortFilesByDate()
