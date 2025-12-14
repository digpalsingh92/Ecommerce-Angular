import { createReducer, on } from "@ngrx/store";
import { login, loginSuccess, loginFailure, signup, signupSuccess, signupFailure } from "./auth.action";


export interface AuthState {
    user: any;
    isAuthenticated: boolean;
    loading: boolean;
    error: string | null;
}

export const initialState: AuthState = {
    user: null,
    isAuthenticated: false,
    loading: false,
    error: null,
};

export const authReducer = createReducer(
    initialState,
    on(login, (state, { email, password }) => ({ ...state, loading: true })),
    on(loginSuccess, (state, { user }) => ({ ...state, user, loading: false })),
    on(loginFailure, (state, { error }) => ({ ...state, error, loading: false })),
    on(signup, (state, { fullName, email, password }) => ({ ...state, loading: true })),
    on(signupSuccess, (state, { user }) => ({ ...state, user, loading: false })),
    on(signupFailure, (state, { error }) => ({ ...state, error, loading: false })),
);