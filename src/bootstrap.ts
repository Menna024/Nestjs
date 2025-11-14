import express from 'express';
import dotenv from 'dotenv';
import path from 'path';
import router from './routes';
import { NextFunction, Response, Request } from 'express';
import {IError} from './utils/Error';
import { dbConnection } from './DB/db.connection';
const app = express();

dotenv.config({ path: path.resolve('./config/.env') });


export const bootstrap = async() => {
    const port = process.env.PORT;
    await dbConnection();
    app.use(express.json());
app.use((err:IError, req:Request, res:Response, next:NextFunction):Response => {
       return res.status(err.statusCode).json({ errorMessage: err.message,
        errorCode: err.statusCode,
        });
    });
      app.use('/api',router);
    app.get('/', (req, res) => {
        res.json('Welcome to the Social App API');
    });

    app.listen(port, () => {
    console.log(`Server is running on http://localhost:${port}`);
  });
}
