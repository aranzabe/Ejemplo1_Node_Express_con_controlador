# Con controlador y middleware

Para añadir controladores y middleware creamos el archivo **MiControlador** en la carpeta **`controllers`**:

```jsx
import { addValue,
    addValueAt,
    getValue,
    getValues,
    removeValueAt,
    updateValueAt } from '../database/database.js'

const controlador = {
    funGet : (req,res) => {
        res.status(200).json({'msg' : 'Gestión del vector', 'valores' : getValues()})
    },
    funGetAt : (req,res) => {
        res.status(200).json({'pos' : req.params.id, 'valor' : getValue(req.params.id)})
    },
    funPost : (req, res) => {
        let nuevoValor = req.body.valor
    
        addValue(nuevoValor)
        res.status(200).json({'msg' : 'Elemento insertado', 'valores' : getValues()})
    },    
    funPostAt : (req, res) => {
        let pos = req.params.id
        let nuevoValor = req.body.valor
    
        addValueAt(nuevoValor, pos)
        res.status(200).json({'msg' : 'Elemento insertado', 'valores' : getValues()})
    },    
    funDelete : (req, res) => {
        let indice = parseInt(req.params.id,10)
        
        removeValueAt(indice)
        res.status(200).json({'msg' : 'Elemento borrado', 'valores' : getValues()})
    },    
    funPut : (req, res) => {
        let indice = parseInt(req.params.id,10)
    
        updateValueAt(indice, req.body.valor)
        res.status(200).json({'msg' : 'Elemento modificado', 'valores' : getValues()})
    }
};

// export {
//     controladorGet,
//     controladorGetAt
// }
export default controlador
```

Creamos un archivo **middlwares.js** en **`middlwarwe`**, con el siguiente código:

```jsx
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
```

Finalmente el código que levanta el servidor y las rutas express:

```jsx
import express from 'express'
import chalk from 'chalk'
import kleur from 'kleur';
import controlador from  './controllers/MiControlador.js'
import { enLimite, otro } from './middleware/middlewares.js'

const app = express()
const port = 9090
app.use(express.json())

app.use(express.json())

app.get('/', controlador.funGet)

app.get('/:id', [enLimite,otro], controlador.funGetAt)

app.delete('/:id', [enLimite,otro], controlador.funDelete)

app.post('/',controlador.funPost)

app.post('/:id',controlador.funPostAt)

app.put('/:id',  enLimite, controlador.funPut)

app.listen(port, () => {
  console.log(kleur.green(`🌎 Servidor corriendo en ${port}`))
})

// console.log(' ✅ Server is running on port 9090')
// console.log(chalk.red('❌ Texto rojo'));
// console.log(chalk.green('✅ Texto verde'));
// console.log(chalk.yellow('‼️ Texto amarillo'));
// console.log(chalk.blue('👽Texto azul'));
// console.log(chalk.blue.bold('🔵 Texto azul y en negrita'));
// console.log(chalk.bgMagenta.white('🌎 Texto blanco con fondo magenta'));
// console.log(chalk.bold.underline.cyan('🔴 Texto llamativo'));
// console.log(chalk.inverse('🟡 Texto con colores invertidos'));

// console.log(kleur.red('⛔️ Error'));
// console.log(kleur.green().bold('🟢 Éxito'));
// console.log(kleur.yellow().underline('⚠️ Advertencia'));

```