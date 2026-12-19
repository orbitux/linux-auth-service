import { getCpuInfo, getDiskInfo, getMemoryInfo } from "../services/systemService.js"

export const getSystemInfoController = async (req, res) => {
    try {
        const [cpu, memory, disk] = await Promise.all([
            Promise.resolve(getCpuInfo()),
            Promise.resolve(getMemoryInfo()),
            getDiskInfo()
        ])
        return res.status(200).json({
            success: true,
            system: {
                cpu,
                memory,
                disk
            }
        })
    } catch (error) {
        console.error('System info error:', error)

        return res.status(500).json({
            success: false,
            message: 'Failed to retrieve system information'
        })
    }
}