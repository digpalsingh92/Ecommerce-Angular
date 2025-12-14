import { createAction, props } from "@ngrx/store";

export const login = createAction(
    '[Auth] Login',
    props<{ email: string; password: string }>()
);  

export const loginSuccess = createAction(
    '[Auth] Login Success',
    props<{ user: any }>()
);

export const loginFailure = createAction(
    '[Auth] Login Failure',
    props<{ error: string }>()
);

export const signup = createAction(
    '[Auth] Signup',
    props<{ fullName: string; email: string; password: string }>()
);

export const signupSuccess = createAction(
    '[Auth] Signup Success',
    props<{ user: any }>()
);

export const signupFailure = createAction( '[Auth] Signup Failure',
    props<{ error: string }>()
);

export const verifyEmail = createAction(
    '[Auth] Verify Email',
    props<{ email: string; code: string }>()
);

export const verifyEmailSuccess = createAction(
    '[Auth] Verify Email Success',
    props<{ user: any }>()
);

export const verifyEmailFailure = createAction(
    '[Auth] Verify Email Failure',
    props<{ error: string }>()
);