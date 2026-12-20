import { execFile } from 'node:child_process'
import { promisify } from 'node:util'
import os from 'node:os'
import formatBytes from '../utils/formatBytes.js'
export const getMemoryInfo = () => {
    const totalMemory = os.totalmem()
    const freeMemory = os.freemem()

    const usedMemory = totalMemory - freeMemory

    return {
        total: totalMemory,
        free: freeMemory,
        used: usedMemory,

        totalReadable: formatBytes(totalMemory),
        freeReadable: formatBytes(freeMemory),
        usedReadable: formatBytes(usedMemory),
        usagePercentage: Number((usedMemory / totalMemory) * 100).toFixed(2)
    }
}

export const getCpuInfo = () => {
    const cpus = os.cpus()

    return {
        model: cpus[0].model,
        cores: cpus.length,
        architecture: os.arch(),
        loadAverage: os.loadavg()
    }
}

const execFileAsync = promisify(execFile)

export const getDiskInfo = async () => {
    const { stdout } = await execFileAsync('df', [
        '-P',
        '-B1',
        '/'
    ])
    const lines = stdout.trim().split('\n')
    const values = lines[1].trim().split(/\s+/)

    const total = Number(values[1])
    const used = Number(values[2])
    const available = Number(values[3])

    return {
        filesystem: values[0],
        total,
        used,
        available,
        totalReadable: formatBytes(total),
        freeReadable: formatBytes(used),
        usedReadable: formatBytes(available),
        usagePercentage: Number((used / total) * 100).toFixed(2),
        mountPoint: values[5]
    }
}