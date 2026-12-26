import { Sequelize } from 'sequelize';

const databaseUrl =
  process.env.DATABASE_URL ||
  'postgresql://gms_user:gms_password@localhost:5432/gms_quotes';

export const sequelize = new Sequelize(databaseUrl, {
  dialect: 'postgres',
  logging: false,
});

