import { Router } from 'express';
import { container } from 'tsyringe';

import { UserController } from '~/controllers/user.controller';
import { UserLocalityController } from '~/controllers/user-locality.controller';
import { updateCurrentUserDto } from '~/dtos/user.dto';
import { userLocalityIdsDto } from '~/dtos/user-locality.dto';
import { requireAuthentication } from '~/middlewares/auth.middleware';
import { createValidator } from '~/middlewares/validator.middleware';

const userController = container.resolve(UserController);
const userLocalityController = container.resolve(UserLocalityController);
const validateUpdateCurrentUser = createValidator(updateCurrentUserDto);
const validateUserLocalityIds = createValidator(userLocalityIdsDto);

export const userRouter = Router();

userRouter.patch(
  '/users/me',
  requireAuthentication,
  validateUpdateCurrentUser,
  userController.updateMe.bind(userController),
);

userRouter.get(
  '/users/me/localities',
  requireAuthentication,
  userLocalityController.findAll.bind(userLocalityController),
);
userRouter.post(
  '/users/me/localities',
  requireAuthentication,
  validateUserLocalityIds,
  userLocalityController.add.bind(userLocalityController),
);
userRouter.delete(
  '/users/me/localities',
  requireAuthentication,
  validateUserLocalityIds,
  userLocalityController.remove.bind(userLocalityController),
);
