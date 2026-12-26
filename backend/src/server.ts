import 'dotenv/config';
import { createApp } from './app';
import { sequelize } from './db/sequelize';
import './models';

const port = Number(process.env.PORT) || 4000;

async function start() {
  try {
    await sequelize.authenticate();
    await sequelize.sync();
    const app = createApp();
    app.listen(port, () => {
      console.log(`GetMyServ Quote API listening on http://localhost:${port}`);
    });
  } catch (err) {
    console.error('Failed to start server:', err);
    process.exit(1);
  }
}

start();
