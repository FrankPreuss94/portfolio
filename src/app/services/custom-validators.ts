import { Injectable } from '@angular/core';
import { AbstractControl, ValidationErrors, ValidatorFn } from '@angular/forms';

@Injectable({ providedIn: 'root' })
export class CustomValidators {
    nameValidator: ValidatorFn = (control: AbstractControl): ValidationErrors | null => {
        const value = String(control.value ?? '').trim();
        if (!value) return null;

        const letterCount = (value.match(/\p{L}/gu) ?? []).length;
        const validCharacters = /^[\p{L}\p{M}]+(?:[ '\u2019-][\p{L}\p{M}]+)*$/u.test(value);
        return letterCount >= 3 && validCharacters ? null : { invalidName: true };
    };

    emailValidator: ValidatorFn = (control: AbstractControl): ValidationErrors | null => {
        const value = String(control.value ?? '').trim();
        if (!value) return null;

        const validEmail =
            /^[A-Za-z]{2}[A-Za-z0-9._+-]*@[A-Za-z]{3,}(?:[A-Za-z0-9-]*[A-Za-z0-9])?(?:\.[A-Za-z]{2,})*\.[A-Za-z]{2,}$/.test(
                value
            );
        return validEmail ? null : { invalidEmail: true };
    };

    messageValidator: ValidatorFn = (control: AbstractControl): ValidationErrors | null => {
        const value = String(control.value ?? '').trim();
        if (!value) return null;

        const letterCount = (value.match(/\p{L}/gu) ?? []).length;
        return letterCount >= 3 ? null : { tooFewLetters: true };
    };
}
