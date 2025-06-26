import { Component, Injectable } from '@angular/core';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../../environments/environment';

// Contact Service
@Injectable({ providedIn: 'root' })
export class ContactService {
  private scriptURL = environment.webUrl;

  constructor() { }

  submitToSheet(formData: any): Promise<void> {
    return fetch(this.scriptURL, {
      method: 'POST',
      mode: 'no-cors',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(formData)
    }).then(() => {
      console.log('Form submitted to Google Sheet');  
    }).catch((error) => {
      console.error('Submission failed:', error);
    });
  }
}

@Component({
  selector: 'app-contact',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './contact.component.html',
  styleUrls: ['./contact.component.scss']
})
export class ContactComponent {
  contactForm: FormGroup;
  formSubmitted = false;
  isLoading = false;

  notification: { message: string; type: 'success' | 'error' } | null = null;

  constructor(
    private fb: FormBuilder,
    private contactService: ContactService
  ) {
    this.contactForm = this.fb.group({
      fullName: ['', [Validators.required, Validators.pattern(/^[A-Za-z\s]+$/)]],
      email: ['', [Validators.required, Validators.email]],
      phone: ['', [Validators.pattern(/^\d{10}$/)]],
      message: ['', [Validators.required, Validators.minLength(10)]],
    });
  }

  onSubmit() {
    this.formSubmitted = true;

    if (this.contactForm.valid) {
      const formData = {
        ...this.contactForm.value,
        timestamp: new Date().toISOString()
      };

      this.isLoading = true;

      this.contactService.submitToSheet(formData).then(() => {
        this.notification = { message: 'Form submitted successfully!', type: 'success' };
        this.contactForm.reset();
        this.formSubmitted = false;
      }).catch(() => {
        this.notification = { message: 'Form submission failed.', type: 'error' };
      }).finally(() => {
        this.isLoading = false;
        setTimeout(() => this.notification = null, 3000);
      });
    } else {
      this.contactForm.markAllAsTouched();
    }
  }

  onReset() {
    this.contactForm.reset();
    this.formSubmitted = false;
  }
}
