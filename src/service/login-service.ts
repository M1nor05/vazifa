import api from "../api/api";
import type { LoginPayload } from "../type/loginPayload";

export const loginUser = async (payload: LoginPayload) => {
  const { data } = await api.get("/auth"); // 👈 MUHIM

  const user = data.find(
    (u: any) =>
      u.name === payload.username &&
      u.password === payload.password
  );

  if (!user) {
    throw new Error("Login yoki parol noto‘g‘ri");
  }

  return user; // token shu yerda bor
};
