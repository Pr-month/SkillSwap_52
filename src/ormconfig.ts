import 'dotenv/config';
import { DataSource } from 'typeorm';
import { appConfig } from './config/app.config';

const config = appConfig();

export const AppDataSource = new DataSource({
  type: 'postgres',
  ...config.db,
  entities: [`${__dirname}/**/*.entity{.ts,.js}`],
  synchronize: !config.production,
});
