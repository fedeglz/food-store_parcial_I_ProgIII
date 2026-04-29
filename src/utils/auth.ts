import type { Rol } from "../types/Rol";
import { getUser, removeUser } from "./localStorage";
import { navigate } from "./navigate";

export const checkAuthUser = (
  redirectIfNotLogged: string,
  redirectIfWrongRole: string,
  role: Rol
) => {
  const user = getUser();

  if (!user) {
    navigate(redirectIfNotLogged);
    return;
  }

  const currentUser = user;

  if (currentUser.rol !== role) {
    navigate(redirectIfWrongRole);
    return;
  }

  console.log("Acceso permitido");
};

export const logout = () => {
  removeUser();
  navigate("/src/pages/auth/login/login.html");
};