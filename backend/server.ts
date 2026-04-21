import './_app_init.ts';
import { app } from './app.ts';
import { serverPort } from './common/env.ts';
import { initializeServices } from './common/initialize.ts';

(async () => {
    await initializeServices();
    app.listen(serverPort, () => {
        console.log(`Listening on http://localhost:${serverPort}`);
    });
})();
