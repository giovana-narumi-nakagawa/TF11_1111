import { ListApi, UserModel } from "@app/js/app.types";

export interface UserState {
  users: UserModel[];
  currentPage: number;
  totalPages: number;
  loading: boolean;
}

export type UserAction =
  | { type: "SET_LOADING"; payload: boolean }
  | { type: "SET_USERS"; payload: ListApi<UserModel> }
  | { type: "SET_PAGE"; payload: number };

export const initialState: UserState = {
  users: [],
  currentPage: 1,
  totalPages: 1,
  loading: false,
};

export function userReducer(state: UserState, action: UserAction): UserState {
  switch (action.type) {
    case "SET_LOADING":
      return { ...state, loading: action.payload };

    case "SET_USERS":
      return {
        ...state,
        users: action.payload.rows,
        totalPages: action.payload.totalPages,
      };

    case "SET_PAGE":
      return { ...state, currentPage: action.payload };

    default:
      return state;
  }
}