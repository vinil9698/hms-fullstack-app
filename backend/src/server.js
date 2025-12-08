import express from 'express';
import cors from 'cors';
import { sequelize } from '../src/config/database.js';
import './models/index.js';
import { routes } from './routes/index.js';

const app = express();

app.use(cors()); // Handles Cross Origin
app.use(express.json()); // Parses Request bodies

app.get('/test', (req, res) => {
    res.send('Hello from sever')
})

// API Routes
app.use('/api/auth', routes.auth);
app.use('/api/roles', routes.role);
app.use('/api/users', routes.user);

sequelize.authenticate()
    .then(() => {
        console.log('Database connected sucessfully!');
        sequelize.sync({ alter: true })
            .then(() => {
                console.log('DB models are synced sucessfully');
                app.listen(process.env.PORT, () => {
                    console.log(`Server running on port ${process.env.PORT}`)
                });
            })
            .catch((err) => {
                console.log(`DB sync failed:`, err);
            })
    })
    .catch((err) => {
        console.log('Database connection failed:', err);
    })