# Minha Gameteca — Microsserviços com Node.js

## Como rodar

Abra 3 terminais e rode, em cada um:

```bash
# Terminal 1
cd catalogo-service && node server.js

# Terminal 2
cd usuarios-service && node server.js

# Terminal 3
cd biblioteca-service && node server.js
```

## Exemplos de requisições

### catalogo-service (porta 3001)
- GET http://localhost:3001/jogos
- GET http://localhost:3001/jogos/1
- POST http://localhost:3001/jogos → body: { "titulo": "...", "plataforma": "...", "genero": "..." }
- DELETE http://localhost:3001/jogos/1

### usuarios-service (porta 3002)
- GET http://localhost:3002/usuarios
- POST http://localhost:3002/usuarios → body: { "nome": "...", "email": "..." }

### biblioteca-service (porta 3000)
- POST http://localhost:3000/biblioteca → body: { "usuarioId": 1, "jogoId": 2 }
- GET http://localhost:3000/biblioteca/1

## Reflexão

**O que acontece se um serviço cair?**
Se o `catalogo-service` estiver fora do ar, o `biblioteca-service` não consegue buscar os dados dos jogos e retorna erro 503. O mesmo vale para o `usuarios-service`. Os outros dois serviços continuam funcionando normalmente entre si, pois são independentes — essa é justamente uma vantagem dos microsserviços.

**Vantagens da separação:**
Cada serviço pode ser desenvolvido, atualizado e escalado de forma independente. Se o catálogo de jogos receber muito tráfego, só ele precisa de mais recursos. Além disso, times diferentes podem trabalhar em cada serviço sem interferir no código dos outros.

**Problemas novos que surgem:**
A comunicação via HTTP adiciona latência e pontos de falha que não existem num monolito. É preciso lidar com serviços fora do ar, timeouts e consistência de dados distribuídos. O ambiente de desenvolvimento também fica mais complexo, pois é necessário subir múltiplos processos ao mesmo tempo.