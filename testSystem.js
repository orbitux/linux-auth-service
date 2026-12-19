import { getCpuInfo, getDiskInfo, getMemoryInfo } from "./src/services/systemService.js";

const main = async () => {
    console.log('CPU : ', getCpuInfo());
    console.log('Memory : ', getMemoryInfo());
    console.log('Disk:', await getDiskInfo())
}
main()
