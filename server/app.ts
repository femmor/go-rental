import express from 'express';
import { connectDb } from './config/connectDb';

const app = express();

app.use(express.json());

const PORT = process.env.PORT || 3000;

app.get('/health', (req, res) => {
    res.json({
        message: 'Server is healthy!',
    })
});

// Connect to DB and start the server
const startServer = async () => {
    try {
        await connectDb();
        app.listen(PORT, () => {
            console.log(`Server is running on port ${PORT}`);
        });
    } catch (error) {
        console.error('Failed to start server:', error);
    }
}

startServer();