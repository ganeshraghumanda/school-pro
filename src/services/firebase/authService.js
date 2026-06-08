import {
  signInWithEmailAndPassword,
  signOut,
  onAuthStateChanged,
  RecaptchaVerifier,
  signInWithPhoneNumber
} from 'firebase/auth';
import { auth } from './firebase';

// Email + Password login (Principal & Teacher)
export const loginWithEmail = async (email, password) => {
  try {
    const result = await signInWithEmailAndPassword(auth, email, password);
    return { success: true, user: result.user };
  } catch (error) {
    let message = 'Login failed. Please try again.';
    if (error.code === 'auth/user-not-found' || error.code === 'auth/wrong-password' || error.code === 'auth/invalid-credential') {
      message = 'Invalid email or password. Please try again.';
    } else if (error.code === 'auth/too-many-requests') {
      message = 'Too many login attempts. Please try again later.';
    } else if (error.code === 'auth/network-request-failed') {
      message = 'Network error. Please check your internet connection.';
    }
    return { success: false, message, error };
  }
};

// Phone + OTP login (Parent)
export const setupRecaptcha = (elementId) => {
  if (!window.recaptchaVerifier) {
    window.recaptchaVerifier = new RecaptchaVerifier(auth, elementId, {
      size: 'invisible',
      callback: () => {},
    });
  }
  return window.recaptchaVerifier;
};

export const sendOTP = async (phoneNumber) => {
  try {
    const appVerifier = setupRecaptcha('recaptcha-container');
    const confirmationResult = await signInWithPhoneNumber(auth, phoneNumber, appVerifier);
    window.confirmationResult = confirmationResult;
    return { success: true };
  } catch (error) {
    // Reset recaptcha on failure
    if (window.recaptchaVerifier) {
      window.recaptchaVerifier.clear();
      window.recaptchaVerifier = null;
    }
    let message = 'Failed to send OTP. Please try again.';
    if (error.code === 'auth/invalid-phone-number') {
      message = 'Invalid phone number. Please enter a valid number.';
    } else if (error.code === 'auth/too-many-requests') {
      message = 'Too many OTP requests. Please wait before trying again.';
    }
    return { success: false, message, error };
  }
};

export const verifyOTP = async (otpCode) => {
  try {
    const result = await window.confirmationResult.confirm(otpCode);
    return { success: true, user: result.user };
  } catch (error) {
    let message = 'Invalid OTP. Please check and try again.';
    if (error.code === 'auth/code-expired') {
      message = 'OTP has expired. Please request a new one.';
    }
    return { success: false, message, error };
  }
};

// Logout
export const logout = async () => {
  try {
    await signOut(auth);
    // Clear recaptcha if exists
    if (window.recaptchaVerifier) {
      window.recaptchaVerifier.clear();
      window.recaptchaVerifier = null;
    }
    return { success: true };
  } catch (error) {
    return { success: false, error };
  }
};

// Auth state observer
export const onAuthChange = (callback) => {
  return onAuthStateChanged(auth, callback);
};

export { auth };
