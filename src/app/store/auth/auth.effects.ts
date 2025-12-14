import { Injectable, inject } from '@angular/core';
import { Actions, createEffect, ofType } from '@ngrx/effects';
import {
  login,
  loginSuccess,
  loginFailure,
  signup,
  signupSuccess,
  signupFailure,
  verifyEmail,
  verifyEmailFailure,
  verifyEmailSuccess,
} from './auth.action';
import { switchMap, map, catchError } from 'rxjs/operators';
import { of } from 'rxjs';
import { Auth } from '../../services/auth';

@Injectable()
export class AuthEffects {
  private actions$ = inject(Actions);
  private auth = inject(Auth);

  loginEffect = createEffect(() =>
    this.actions$.pipe(
      ofType(login),
      switchMap(({ email, password }) =>
        this.auth.login(email, password).pipe(
          map((user) => loginSuccess({ user })),
          catchError((error) => of(loginFailure({ error })))
        )
      )
    )
  );

  signupEffect = createEffect(() =>
    this.actions$.pipe(
      ofType(signup),
      switchMap(({ fullName, email, password }) =>
        this.auth.signup(fullName, email, password).pipe(
          map((user) => signupSuccess({ user })),
          catchError((error) => of(signupFailure({ error })))
        )
      )
    )
  );

}
