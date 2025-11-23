import { ContactFormData, ContactFormErrors } from '../types';

// Sanitize input to prevent XSS
export const sanitizeInput = (input: string): string => {
  return input.replace(/<[^>]*>/g, '').trim();
};

// Email validation regex
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// Phone validation regex (XXX-XXX-XXXX format)
const PHONE_REGEX = /^\d{3}-\d{3}-\d{4}$/;

// Validate contact form
export const validateContactForm = (formData: ContactFormData): ContactFormErrors => {
  const errors: ContactFormErrors = {};

  // Validate name
  const sanitizedName = sanitizeInput(formData.name);
  if (!sanitizedName || sanitizedName.length < 2) {
    errors.name = 'Name must be at least 2 characters';
  }

  // Validate email
  const sanitizedEmail = sanitizeInput(formData.email);
  if (!sanitizedEmail) {
    errors.email = 'Email is required';
  } else if (!EMAIL_REGEX.test(sanitizedEmail)) {
    errors.email = 'Please enter a valid email address';
  }

  // Validate phone
  const sanitizedPhone = sanitizeInput(formData.phone);
  if (!sanitizedPhone) {
    errors.phone = 'Phone number is required';
  } else if (!PHONE_REGEX.test(sanitizedPhone)) {
    errors.phone = 'Phone must be in format XXX-XXX-XXXX';
  }

  // Validate subject
  const sanitizedSubject = sanitizeInput(formData.subject);
  if (!sanitizedSubject || sanitizedSubject.length < 3) {
    errors.subject = 'Subject must be at least 3 characters';
  }

  // Validate message
  const sanitizedMessage = sanitizeInput(formData.message);
  if (!sanitizedMessage || sanitizedMessage.length < 10) {
    errors.message = 'Message must be at least 10 characters';
  }

  return errors;
};

// Format phone number as user types
export const formatPhoneNumber = (value: string): string => {
  // Remove all non-digits
  const cleaned = value.replace(/\D/g, '');

  // Format as XXX-XXX-XXXX
  if (cleaned.length <= 3) {
    return cleaned;
  } else if (cleaned.length <= 6) {
    return `${cleaned.slice(0, 3)}-${cleaned.slice(3)}`;
  } else {
    return `${cleaned.slice(0, 3)}-${cleaned.slice(3, 6)}-${cleaned.slice(6, 10)}`;
  }
};
