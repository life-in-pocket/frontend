import request from "./client";
import type { User } from "../types/user";

const PATH = "/users";

export const getUser = (): Promise<User> =>
    request<User>(`${PATH}/me`);