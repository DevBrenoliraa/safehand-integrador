import express from 'express';
import cors from 'cors';

import { erroHandler } from './middleware/erroHandler.js';
import { connection } from './config/sequelize.js';

// Importação de tabelas
import { epiModel } from './features/epis/epiModel.js';
import { funcModel } from './features/funcionarios/funcModel.js';
import { userModel } from './features/usuarios/userModel.js';

// Importação de Rotas
import { epiRoutes } from './features/epis/epiRoutes.js';
import { funcRoutes } from './features/funcionarios/funcRoutes.js';
import { userRoutes } from './features/usuarios/userRoutes.js';

const app = express();
connection.sync();

app.use(cors({
    orrigin: '*',
    methods: ['GET', 'POST', 'PUT', 'DELETE'],
    credentials: true
}));

app.use(express.json());

app.use('/api/epis', epiRoutes); // http://localhost:3000/api/epis
app.use('/api/funcionarios', funcRoutes); // http://localhost:3000/api/funcionarios
app.use('/api/usuarios', userRoutes); // http://localhost:3000/api/usuarios

app.use(erroHandler);

export default app;