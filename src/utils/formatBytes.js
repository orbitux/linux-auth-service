const formatBytes = (bytes) => {
    if (bytes === 0) return '0 Bytes'
    const units = ['Bytes', 'KB', 'MB', 'GB', 'TB']
    const unitIndex = Math.floor(Math.log(bytes) / Math.log(1024))

    const value = bytes / Math.pow(1024, unitIndex)
    return `${value.toFixed(2)} ${units[unitIndex]}`
}
export default formatBytes