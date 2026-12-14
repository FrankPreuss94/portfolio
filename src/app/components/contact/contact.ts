import { Component, inject } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { TranslatePipe } from '@ngx-translate/core';
import { CustomValidators } from '../../services/custom-validators';

@Component({
  imports: [ReactiveFormsModule, RouterLink, TranslatePipe],
  selector: 'app-contact',
  styleUrl: './contact.scss',
  templateUrl: './contact.html',
})
export class Contact {
  showNameError = false;
  showEmailError = false;
  showMessageError = false;
  submitError = '';
  showSuccessToast = false;
  private toastTimeout?: ReturnType<typeof setTimeout>;

  private customValidators = inject(CustomValidators);

  contactForm = new FormGroup({
    name: new FormControl('', { nonNullable: true, validators: [Validators.required, this.customValidators.nameValidator] }),
    email: new FormControl('', { nonNullable: true, validators: [Validators.required, this.customValidators.emailValidator] }),
    message: new FormControl('', { nonNullable: true, validators: [Validators.required, this.customValidators.messageValidator] }),
    privacy: new FormControl(false, { nonNullable: true, validators: [Validators.requiredTrue] }),
  });

  get canSubmit(): boolean {
    const { name, email, message, privacy } = this.contactForm.controls;
    return !!name.value.trim() && !!email.value.trim() && !!message.value.trim() && privacy.value;
  }

  onNameBlur() {
    this.showNameError = !this.contactForm.controls.name.value.trim();
  }

  onEmailBlur() {
    this.showEmailError = !this.contactForm.controls.email.value.trim();
  }

  onMessageBlur() {
    this.showMessageError = !this.contactForm.controls.message.value.trim();
  }

  onSubmit(event: Event) {
    event.preventDefault();

    const { name, email, message, privacy } = this.contactForm.controls;
    if (!this.canSubmit) return;

    if (name.invalid) {
      this.submitError = 'contact.errors.name';
    } else if (email.invalid) {
      this.submitError = 'contact.errors.email';
    } else if (message.invalid) {
      this.submitError = 'contact.errors.message';
    } else {
      this.submitError = '';
      this.contactForm.reset();
      this.showNameError = false;
      this.showEmailError = false;
      this.showMessageError = false;
      this.showSuccessToast = true;

      if (this.toastTimeout) {
        clearTimeout(this.toastTimeout);
      }

      this.toastTimeout = setTimeout(() => {
        this.showSuccessToast = false;
        this.toastTimeout = undefined;
      }, 4000);
    }
  }
}
