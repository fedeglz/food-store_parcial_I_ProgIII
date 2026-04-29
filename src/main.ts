import { checkAuthUser } from "./utils/auth";

const initApp = () => {
  const path = window.location.pathname;

  console.log("PATH:", path);

  if (
    path.includes("/auth/login") ||
    path.includes("/auth/registro")
  ) {
    return;
  }

  if (path.includes("/admin")) {
    checkAuthUser(
      "/src/pages/auth/login/login.html",
      "/src/pages/client/home/home.html",
      "admin"
    );
    return;
  }

  if (path.includes("/cliente")) {
    checkAuthUser(
      "/src/pages/auth/login/login.html",
      "/src/pages/admin/home/home.html",
      "cliente"
    );
    return;
  }
};

initApp();