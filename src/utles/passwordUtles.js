import bcrypt from "bcrypt"
import _default from "http-status-codes"

function hashPassword (password) {
    return bcrypt.hash (password,10)
}
 const  comparePassword = (password,hashedpassword)=>{
        return bcrypt.compare(password,hashedpassword)
    }

export {hashPassword,comparePassword} 