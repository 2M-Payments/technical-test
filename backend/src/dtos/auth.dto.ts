export type {
  AuthSessionDto,
  AuthUserDto,
  CurrentUserResponseDto,
} from '~/types/auth';

/**
 * @openapi
 * components:
 *   schemas:
 *     AuthUser:
 *       type: object
 *       required: [id, name, email, emailVerified, createdAt, updatedAt]
 *       example:
 *         id: 550e8400-e29b-41d4-a716-446655440000
 *         name: Ada Lovelace
 *         email: ada@example.com
 *         emailVerified: false
 *         image: null
 *         createdAt: '2026-12-02T12:00:00.000Z'
 *         updatedAt: '2026-12-02T12:00:00.000Z'
 *       properties:
 *         id:
 *           type: string
 *         name:
 *           type: string
 *         email:
 *           type: string
 *           format: email
 *         emailVerified:
 *           type: boolean
 *         image:
 *           type: string
 *           format: uri
 *           nullable: true
 *         createdAt:
 *           type: string
 *           format: date-time
 *         updatedAt:
 *           type: string
 *           format: date-time
 *     AuthSession:
 *       type: object
 *       required: [id, userId, token, expiresAt, createdAt, updatedAt]
 *       example:
 *         id: 660e8400-e29b-41d4-a716-446655440000
 *         userId: 550e8400-e29b-41d4-a716-446655440000
 *         token: opaque-session-token
 *         expiresAt: '2027-01-01T12:00:00.000Z'
 *         ipAddress: null
 *         userAgent: null
 *         createdAt: '2026-12-02T12:00:00.000Z'
 *         updatedAt: '2026-12-02T12:00:00.000Z'
 *       properties:
 *         id:
 *           type: string
 *         userId:
 *           type: string
 *         token:
 *           type: string
 *         expiresAt:
 *           type: string
 *           format: date-time
 *         ipAddress:
 *           type: string
 *           nullable: true
 *         userAgent:
 *           type: string
 *           nullable: true
 *         createdAt:
 *           type: string
 *           format: date-time
 *         updatedAt:
 *           type: string
 *           format: date-time
 *     CurrentUserResponse:
 *       type: object
 *       nullable: true
 *       required: [session, user]
 *       example:
 *         session:
 *           id: 660e8400-e29b-41d4-a716-446655440000
 *           userId: 550e8400-e29b-41d4-a716-446655440000
 *           token: opaque-session-token
 *           expiresAt: '2027-01-01T12:00:00.000Z'
 *           ipAddress: null
 *           userAgent: null
 *           createdAt: '2026-12-02T12:00:00.000Z'
 *           updatedAt: '2026-12-02T12:00:00.000Z'
 *         user:
 *           id: 550e8400-e29b-41d4-a716-446655440000
 *           name: Ada Lovelace
 *           email: ada@example.com
 *           emailVerified: false
 *           image: null
 *           createdAt: '2026-12-02T12:00:00.000Z'
 *           updatedAt: '2026-12-02T12:00:00.000Z'
 *       properties:
 *         session:
 *           $ref: '#/components/schemas/AuthSession'
 *         user:
 *           $ref: '#/components/schemas/AuthUser'
 *     SignUpInput:
 *       type: object
 *       required: [name, email, password]
 *       example:
 *         name: Ada Lovelace
 *         email: ada@example.com
 *         password: password1234
 *       properties:
 *         name:
 *           type: string
 *         email:
 *           type: string
 *           format: email
 *         password:
 *           type: string
 *           format: password
 *           minLength: 8
 *         image:
 *           type: string
 *           format: uri
 *         callbackURL:
 *           type: string
 *           format: uri
 *         rememberMe:
 *           type: boolean
 *           default: true
 *     SignInInput:
 *       type: object
 *       required: [email, password]
 *       example:
 *         email: ada@example.com
 *         password: password1234
 *       properties:
 *         email:
 *           type: string
 *           format: email
 *         password:
 *           type: string
 *           format: password
 *           minLength: 8
 *         callbackURL:
 *           type: string
 *           format: uri
 *         rememberMe:
 *           type: boolean
 *           default: true
 *     SignUpResponse:
 *       type: object
 *       required: [token, user]
 *       example:
 *         token: opaque-session-token
 *         user:
 *           id: 550e8400-e29b-41d4-a716-446655440000
 *           name: Ada Lovelace
 *           email: ada@example.com
 *           emailVerified: false
 *           image: null
 *           createdAt: '2026-12-02T12:00:00.000Z'
 *           updatedAt: '2026-12-02T12:00:00.000Z'
 *       properties:
 *         token:
 *           type: string
 *           nullable: true
 *         user:
 *           $ref: '#/components/schemas/AuthUser'
 *     SignInResponse:
 *       type: object
 *       required: [redirect, token, user]
 *       example:
 *         redirect: false
 *         token: opaque-session-token
 *         url: null
 *         user:
 *           id: 550e8400-e29b-41d4-a716-446655440000
 *           name: Ada Lovelace
 *           email: ada@example.com
 *           emailVerified: false
 *           image: null
 *           createdAt: '2026-12-02T12:00:00.000Z'
 *           updatedAt: '2026-12-02T12:00:00.000Z'
 *       properties:
 *         redirect:
 *           type: boolean
 *         token:
 *           type: string
 *         url:
 *           type: string
 *           format: uri
 *           nullable: true
 *         user:
 *           $ref: '#/components/schemas/AuthUser'
 *     SignOutResponse:
 *       type: object
 *       required: [success]
 *       example:
 *         success: true
 *       properties:
 *         success:
 *           type: boolean
 *         url:
 *           type: string
 *           format: uri
 *         redirect:
 *           type: boolean
 *     AuthErrorResponse:
 *       type: object
 *       required: [code, message]
 *       example:
 *         code: INVALID_EMAIL_OR_PASSWORD
 *         message: Invalid email or password
 *       properties:
 *         code:
 *           type: string
 *         message:
 *           type: string
 */

