import { PrismaClient } from '@prisma/client';

export const database = new PrismaClient();

/**
 * Conección al enviador de mails
 */
export const mailSettings = {
  host: '',
  secure: true,
  auth: {
    user: '',
    pass: ''
  }
};
