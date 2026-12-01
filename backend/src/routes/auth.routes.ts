import { toNodeHandler } from 'better-auth/node';
import { Router } from 'express';

import { auth } from '~/auth';

export const authRouter = Router();

/**
 * @openapi
 * /api/auth/sign-up/email:
 *   post:
 *     tags: [Auth]
 *     summary: Create an account with an e-mail address and password
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [name, email, password]
 *             properties:
 *               name:
 *                 type: string
 *               email:
 *                 type: string
 *                 format: email
 *               password:
 *                 type: string
 *                 format: password
 *                 minLength: 8
 *     responses:
 *       200:
 *         description: Account created
 *       400:
 *         description: Invalid registration data
 *
 * /api/auth/sign-in/email:
 *   post:
 *     tags: [Auth]
 *     summary: Sign in with an e-mail address and password
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [email, password]
 *             properties:
 *               email:
 *                 type: string
 *                 format: email
 *               password:
 *                 type: string
 *                 format: password
 *     responses:
 *       200:
 *         description: Authenticated session
 *       401:
 *         description: Invalid credentials
 *
 * /api/auth/sign-out:
 *   post:
 *     tags: [Auth]
 *     summary: Sign out the current session
 *     responses:
 *       200:
 *         description: Session ended
 */
authRouter.all('/*splat', toNodeHandler(auth));
