import express from 'express';
import cors from 'cors';
import morgan from 'morgan';
import { HttpException, HttpStatusFlags } from './exception.ts';
import { corsOrigin } from './common/env.ts';

const app = express();

app.use(express.json());
app.use(cors({ origin: corsOrigin }));
app.use(morgan('dev'));

app.get('/health', (_req, res) => {
    res.json({ status: HttpStatusFlags.SUCCESS, message: 'ok' });
});

app.use((err: unknown, _req: express.Request, res: express.Response, _next: express.NextFunction) => {
    if (err instanceof HttpException) {
        res.status(err.status).json({ status: err.statusFlag, message: err.message });
        return;
    }
    console.error('Unhandled error', err);
    res.status(500).json({ status: HttpStatusFlags.FAILED, message: 'Unknown server error.' });
});

export { app };
