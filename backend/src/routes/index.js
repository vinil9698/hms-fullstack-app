import authRoutes from '../routes/auth.routes.js';
import roleRoutes from '../routes/role.routes.js';
import userRoutes from '../routes/user.routes.js';

export const routes = {
    auth: authRoutes,
    role: roleRoutes,
    user: userRoutes
}