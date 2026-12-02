export type AuthUserDto = {
  id: string;
  name: string;
  email: string;
  emailVerified: boolean;
  image: string | null;
  createdAt: string;
  updatedAt: string;
};

export type AuthSessionDto = {
  id: string;
  userId: string;
  token: string;
  expiresAt: string;
  ipAddress: string | null;
  userAgent: string | null;
  createdAt: string;
  updatedAt: string;
};

export type CurrentUserResponseDto = {
  session: AuthSessionDto;
  user: AuthUserDto;
} | null;

/**
 * @openapi
 * components:
 *   schemas:
 *     AuthUser:
 *       type: object
 *       required: [id, name, email, emailVerified, createdAt, updatedAt]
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
 *       properties:
 *         session:
 *           $ref: '#/components/schemas/AuthSession'
 *         user:
 *           $ref: '#/components/schemas/AuthUser'
 *     SignUpInput:
 *       type: object
 *       required: [name, email, password]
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
 *     SignInInput:
 *       type: object
 *       required: [email, password]
 *       properties:
 *         email:
 *           type: string
 *           format: email
 *         password:
 *           type: string
 *           format: password
 *     SignUpResponse:
 *       type: object
 *       required: [token, user]
 *       properties:
 *         token:
 *           type: string
 *           nullable: true
 *         user:
 *           $ref: '#/components/schemas/AuthUser'
 *     SignInResponse:
 *       type: object
 *       required: [redirect, token, user]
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
 *       properties:
 *         success:
 *           type: boolean
 *         url:
 *           type: string
 *           format: uri
 *         redirect:
 *           type: boolean
 */
