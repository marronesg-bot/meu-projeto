import app from './app.ts';  //tras o app que o outro arquivo exportou
// (./) significa da mesma pasta

app.listen(Number(process.env.PORT) || 3000);
// app.listen manda o app escutar pela porta 3000 ficando http://localhost:3000
// process.env.PORT lê uma variável de ambiente PORT. Se ela existir vale ela
// se não vale a 3000. Usa-se o 3000 como padrão