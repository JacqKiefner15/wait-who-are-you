import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-contact',
  imports: [FormsModule, CommonModule],
  templateUrl: './contact.html',
  styleUrl: './contact.css'
})
export class Contact {
  contactForm = {
    name: '',
    email: '',
    subject: '',
    message: ''
  };

  isSubmitting = false;
  isSubmitted = false;

  onSubmit() {
    if (this.isValidForm()) {
      this.isSubmitting = true;
      
      // Create the email body
      const emailBody = `Name: ${this.contactForm.name}
Email: ${this.contactForm.email}
Subject: ${this.contactForm.subject}

Message:
${this.contactForm.message}`;
      
      // Create mailto link with the hidden email
      const mailtoLink = `mailto:waitwhoareyouofficial@gmail.com?subject=${encodeURIComponent(this.contactForm.subject)}&body=${encodeURIComponent(emailBody)}`;
      
      // Open the default email client
      window.location.href = mailtoLink;
      
      // Simulate submission delay and show success message
      setTimeout(() => {
        this.isSubmitting = false;
        this.isSubmitted = true;
        this.resetForm();
        
        // Hide success message after 5 seconds
        setTimeout(() => {
          this.isSubmitted = false;
        }, 5000);
      }, 1000);
    }
  }

  private isValidForm(): boolean {
    return !!(this.contactForm.name && 
              this.contactForm.email && 
              this.contactForm.subject && 
              this.contactForm.message);
  }

  private resetForm() {
    this.contactForm = {
      name: '',
      email: '',
      subject: '',
      message: ''
    };
  }
}
