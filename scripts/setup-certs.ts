import { existsSync, mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

if (process.env.USE_HTTPS !== 'true') {
    process.exit(0);
}

const certDir = '.cert';
mkdirSync(certDir, { recursive: true });
const key = join(certDir, 'cert.key');
const crt = join(certDir, 'cert.crt');
if (!existsSync(key) || !existsSync(crt)) {
    const { default: mkcert } = await import('mkcert');
    const ca = await mkcert.createCA({ organization: 'Dev', countryCode: 'US', state: 'Dev', locality: 'Dev', validity: 365 });
    const cert = await mkcert.createCert({ ca, domains: ['localhost'], validity: 365 });
    writeFileSync(key, cert.key, 'utf-8');
    writeFileSync(crt, cert.cert, 'utf-8');
}
