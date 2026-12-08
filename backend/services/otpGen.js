import crypto from "crypto"

function otpGen() {
    return crypto.randomInt(100000, 1000000).toString()
}
    
export default otpGen
