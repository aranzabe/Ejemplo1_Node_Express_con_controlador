import { size } from '../database/database.js'

const  enLimite = (req,res,next) => {
    if (req.params.id <0 || req.params.id>=size()){
        return res.status(203).json({'msg':'Error índice incorrecto'})
    } else {
        next()
    }
}

const  otro = (req,res,next) => {
    if (1==2){
        return res.status(203).json({'msg':'Error en middleware otro'})
    } else {
        next()
    }
}

export {
    enLimite,
    otro
}