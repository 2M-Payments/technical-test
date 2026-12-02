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
 *             $ref: '#/components/schemas/SignUpInput'
 *     responses:
 *       200:
 *         description: Account created
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/SignUpResponse'
 *       422:
 *         description: Invalid registration data
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/AuthErrorResponse'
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
 *             $ref: '#/components/schemas/SignInInput'
 *     responses:
 *       200:
 *         description: Authenticated session
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/SignInResponse'
 *       401:
 *         description: Invalid credentials
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/AuthErrorResponse'
 *
 * /api/auth/get-session:
 *   get:
 *     tags: [Auth]
 *     summary: Get the current user
 *     description: Returns the current session and user, or null when no session is active.
 *     responses:
 *       200:
 *         description: Current session and user
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/CurrentUserResponse'
 *
 * /api/auth/sign-out:
 *   post:
 *     tags: [Auth]
 *     summary: Sign out the current session
 *     responses:
 *       200:
 *         description: Session ended
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/SignOutResponse'
 */
authRouter.all('/*splat', toNodeHandler(auth));
