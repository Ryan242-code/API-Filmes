const express = require('express')
const app = express()
const PORT = 3009

app.use(express())

let filmes = [
    { id: 1, nome: 'Kung Fu Panda', avaliação: 4.5 },
    { id: 2, nome: 'Gato de Botas 2', avaliação: 4.9 },
    { id: 3, nome: 'Rio', avaliação: 4.6 },
    { id: 4, nome: 'A Lenda dos Guardiões', avaliação: 4.8 },
    { id: 5, nome: 'Toy Story', avaliação: 4.7 },
]

app.get('/filmes', (req, res) => {
    res.json(filmes)
})

//Lista dos filmes pelo id
app.get('/filmes/:id', (req, res) => {
    const id = Number(req.params.id)
    const filme = filmes.find(idFilm => idFilm.id === id)
    if (!filme) {
        return res.status(404).json({
            erro: "Filme não encontrado."
        })
    }
    res.json(filme)
})

//Adicionando filmes
app.post('/filmes', (req, res) => {
    const novoFilme = req.body
    filmes.push(novoFilme)
    res.status(201).json({
        mensagem: 'Filme Adicionado!',
        filme: novoFilme
    })
})

//Atualizando filmes
app.put('/filmes/:id', (req, res) => {
    const id = Number(req.params.id)
    const dados = req.body
    const index = filmes.findIndex(idFilm => idFilm.id)
    if (index === -1) {
        return res.status(404).json({
            erro: 'Filme não encontrado'
        })
    }
    filmes[index] = dados
    res.json({
        mensagem: 'Filme Atualizado!',
        filme: dados
    })
})

//Removendo filmes
app.delete('/filmes/:id', (req, res) => {
    const id = Number(req.params.id)
    filmes = filmes.filter(idFilm => idFilm.id !== id)
    res.json({
        mensagem: 'Filme removido.'
    })
})





app.listen(PORT, () => {
    console.log(`Servidor dos filmes rodando em http://localhost:${PORT}`)
})