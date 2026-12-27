import dotenv from 'dotenv';
import fs from 'fs';
import path from 'path';
import {fileURLToPath} from 'url';

const _dirname = path.dirname(fileURLToPath(import.meta.url));

async function globalSetup() {

  const env = process.env.ENV ?? 'dev';
  const envFilePath = path.join(_dirname, `../fixtures/env.${env}`);    
  const localSecretsFilepath = path.join(_dirname, `../fixtures/local.${env}.env`);

  dotenv.config({ path: envFilePath });

    if (fs.existsSync(localSecretsFilepath)) {
        dotenv.config({ path: localSecretsFilepath });
    }

}

export default globalSetup;