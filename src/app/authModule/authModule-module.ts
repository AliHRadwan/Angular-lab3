import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { ReactiveFormsModule } from '@angular/forms';
import { MatFormFieldModule } from '@angular/material/form-field';

import { AuthModuleRouting } from './authModule-routing-module';
import { Auth } from './auth/auth';
import { Login } from './login/login';
import { Register } from './register/register';

@NgModule({
  declarations: [
    Auth,
    Login,
    Register
  ],
  imports: [
    CommonModule,
    RouterModule,
    AuthModuleRouting,
    FormsModule,
    ReactiveFormsModule,
    MatFormFieldModule
  ],
  exports: [
    Login,
    Register
  ]
})
export class AuthModule { }
