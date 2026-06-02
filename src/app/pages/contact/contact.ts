import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { inject } from '@angular/core';
import { ReactiveFormsModule, FormBuilder, Validators } from '@angular/forms';
import emailjs from '@emailjs/browser';

@Component({
  selector: 'app-contact',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule,],
  templateUrl: './contact.html',
  styleUrls: ['./contact.css']
})
export class Contact {

  isLoading = false;
  messageSent = false;
  errorOccurred = false;

 private fb = inject(FormBuilder);

  contactForm = this.fb.group({
    name: ['', [Validators.required]],
    email: ['', [Validators.required, Validators.email]],
    message: ['', [Validators.required, Validators.minLength(10)]]
  });

  sendMessage() {
    if (this.contactForm.invalid) return;

    this.isLoading = true;
    this.messageSent = false;
    this.errorOccurred = false;

    const formData = this.contactForm.value;

    emailjs.send(
      'service_c9x6azp',
      'template_zz2zoo1',
      {
        from_name: formData.name,
        reply_to: formData.email,
        message: formData.message
      },
      'DsyXCtFcVo1RtaqwS'
    )
    .then(() => {
      this.isLoading = false;
      this.messageSent = true;
      this.contactForm.reset();
    })
    .catch(() => {
      this.isLoading = false;
      this.errorOccurred = true;
    });
  }
}
