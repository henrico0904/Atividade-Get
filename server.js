import express from "express"
import personagens from "./src/data/personagens.js";

const app = express()
app.use(express.json())

const serverPort = 3000;

app.get("/", (req, res) =>{
    res.send("server funcionando...")
})

app.get("/personagem", (req, res) =>{
    res.json(personagens)
})

app.get("/personagem/:id", (req, res) =>{
    const id = parseInt(req.params.id);

    const personagem = personagens.find(p => p.id === id)

    if(personagem){
        res.status(200).json(personagem)
    } else {
        res.status(404).json({
            mensagem: "personagem não encontrado"
        })
    }
})

app.get("/personagem/nome/:nome", (req, res) =>{
    let nome = req.params.nome
    nome = nome.toLowerCase()

    const nomeFilter = personagens.filter(p => p.nome.toLowerCase().includes(nome))

    if(nomeFilter){
        res.status(200).json(nomeFilter)
    } else {
        res.status(404).json({
            mensagem:"personagem não encontrado"
        })
    }
})

app.get("/personagem/raca/:raca", (req, res) =>{
    let raca = req.params.raca
    raca = raca.toLowerCase()

    const racaFilter = personagens.filter(p => p.raca.toLowerCase().includes(raca))

    if(racaFilter){
        res.status(200).json(racaFilter)
    } else {
        res.status(404).json({
            mensagem:"personagem não encontrado"
        })
    }
})

app.get("/personagem/vivos/sim", (req, res) =>{
    const personagensVivos = personagens.filter(p => p.vivo === true)

    if(personagensVivos ){
        res.status(200).json(personagensVivos)
    } else {
        res.status(404).json({
            mensagem:"personagem não encontrado"
        })
    }
})

app.listen(serverPort, () => {
    console.log("ta rodando");
})


