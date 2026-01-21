import dotenv from 'dotenv';
import connectDB from './config/database';

import application from './app';

dotenv.config(
    path, './.env'
); //load environment variables from .env file

const startServer = async () => {
    try {
        await connectDB;
        application.on('Error',(error) =>{
            console.error('Error starting the server:', error);
            throw error;
        });
        
        application.listen(process.env.PORT || 8000, () => {
            console.log(`Server is running on port 
                ${process.env.PORT}`);
        });
        } catch (error) {
            console.log('mongo connection failed', error);
    }
};
    
startServer();