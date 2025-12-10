import { Hono } from 'hono';
import { sendSuccess, sendError, AppError } from '@/utils/response';
import { userSchema, type User } from '@/services/user.schema';
import { HTTP_STATUS } from '@/constants';
import type { AppContext } from '@/types';

const users = new Hono<{ Variables: AppContext }>();
const userList: User[] = [];

// GET /users
users.get('/', (c) => {
  return sendSuccess(c, userList);
});

// GET /users/:id
users.get('/:id', (c) => {
  const id = c.req.param('id');
  const user = userList.find((u) => u.id === id);

  if (!user) {
    const error = new AppError('User not found', HTTP_STATUS.NOT_FOUND);
    return sendError(c, error);
  }

  return sendSuccess(c, user);
});

// POST /users
users.post('/', async (c) => {
  try {
    const body = await c.req.json();
    const validatedData = userSchema.parse(body);

    const newUser: User = {
      ...validatedData,
      id: crypto.randomUUID(),
      createdAt: new Date(),
    };

    userList.push(newUser);
    return sendSuccess(c, newUser, HTTP_STATUS.CREATED);
  } catch (error) {
    if (error instanceof Error) {
      return sendError(c, error, HTTP_STATUS.UNPROCESSABLE_ENTITY);
    }
    throw error;
  }
});

export default users;
