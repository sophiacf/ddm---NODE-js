//importação a partir de commun js
//var express = require("express")

import express from "express";

const app = express();
const porta = 3000;

app.get("/", (request, response) => {
    response.send("Ola, teste!");
});


app.get ("/usuario", (request, response) => {
    response.json ({
    id:1,
    nome:"Sophia cara",
    profissao: "estudante",
});
});

app.get ("/usuarios", (request, response) => {
   response.json ([
    {
        id:2,
        nome: "Joana",
        profissao: "caseira",
    },
    {
        id:3,
        nome:"Miguel",
        profissao: "desempregado"
    },
   ]) 
})

app.listen(porta, (request, response) => {
    console.log('Servidor rodando: http://127.0.0.1:${porta}')
});
