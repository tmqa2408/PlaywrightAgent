import dotenv from 'dotenv';
import path from 'path';

dotenv.config({ path: path.resolve(__dirname, '.env') });

export const config = {
  baseUrl: process.env.BASE_URL || 'https://practicesoftwaretesting.com',
  testUser: {
    email: process.env.TEST_USER_EMAIL || 'customer@practicesoftwaretesting.com',
    password: process.env.TEST_PASSWORD || 'welcome01',
  },
};
