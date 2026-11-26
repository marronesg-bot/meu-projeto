import express from 'express'; //traz a biblioteca express instalda, recebe pedidos http

const app = express();  //cria aplicacao, aonde vai as rotas 
app.use(express.json()); //lê o corpo em formato json

app.get('/api/health', (_request, response) => {  //define uma rota
    response.status(200).json({ server: 'Estou funcionando.'}); //request confirma que o pedido chegou 
});  // response devolve status 200, que é o codigo http que deu certo.

export default app;  // deixa o arquivo disponivel para outros importalos
 //por isso o server.ts consegue usalo