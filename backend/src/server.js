import app from './app.js';

const PORT = 3000;

app.listen(PORT, () => {
    console.log(`Ativo em: http://localhost:${PORT}`);
})

// http://localhost:3000/api/epis --> lisar epis (GET)
// http://localhost:3000/api/epis --> criar epis (POST)

// http://localhost:3000/api/funcionarios --> lisar funcionarios (GET)
// http://localhost:3000/api/funcionarios --> criar funcionarios (POST)

// http://localhost:3000/api/usuarios --> lisar usuarios (GET)
// http://localhost:3000/api/usuarios --> criar usuarios (POST)