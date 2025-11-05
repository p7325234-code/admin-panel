import { AuthBindings } from "@refinedev/core";

export const authProvider: AuthBindings = {
  login: async ({ email, password }) => {
    // You can handle login with email and password here
    // For demo purposes, we'll accept any email/password
    if (email && password) {
      localStorage.setItem(
        "auth",
        JSON.stringify({
          email,
          token: "dummy-token",
        }),
      );
      return {
        success: true,
        redirectTo: "/",
      };
    }

    return {
      success: false,
      error: {
        name: "Login Failed",
        message: "Invalid email or password",
      },
    };
  },
  logout: async () => {
    localStorage.removeItem("auth");
    return {
      success: true,
      redirectTo: "/login",
    };
  },
  check: async () => {
    const auth = localStorage.getItem("auth");
    if (auth) {
      return {
        authenticated: true,
      };
    }

    return {
      authenticated: false,
      redirectTo: "/login",
    };
  },
  getIdentity: async () => {
    const auth = localStorage.getItem("auth");
    if (auth) {
      const { email } = JSON.parse(auth);
      return {
        id: 1,
        name: email,
        email,
      };
    }
    return null;
  },
  onError: async (error) => {
    if (error.status === 401 || error.status === 403) {
      return {
        logout: true,
        redirectTo: "/login",
      };
    }

    return {};
  },
};
