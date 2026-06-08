import { create } from 'zustand';
import { loginWithEmail, logout as firebaseLogout, onAuthChange } from '../services/firebase/authService';

const useAuthStore = create((set, get) => ({
  // State
  user: null,
  userRole: null,          // 'Principal', 'Teacher', 'Parent'
  userName: null,
  isAuthenticated: false,
  isLoading: true,         // True during initial auth check
  loginLoading: false,
  loginError: null,

  // Login with email + password (Principal & Teacher)
  loginWithCredentials: async (email, password, role) => {
    set({ loginLoading: true, loginError: null });
    const result = await loginWithEmail(email, password);
    if (result.success) {
      set({
        user: result.user,
        userRole: role,
        userName: result.user.displayName || email.split('@')[0],
        isAuthenticated: true,
        loginLoading: false,
        loginError: null,
      });
      // Persist role to localStorage for session restore
      localStorage.setItem('ag_user_role', role);
      localStorage.setItem('ag_user_name', result.user.displayName || email.split('@')[0]);
      return { success: true };
    } else {
      set({ loginLoading: false, loginError: result.message });
      return { success: false, message: result.message };
    }
  },

  // Set user after OTP verification (Parent)
  setParentUser: (user, studentName) => {
    const name = studentName || 'Parent';
    set({
      user,
      userRole: 'Parent',
      userName: name,
      isAuthenticated: true,
      loginLoading: false,
      loginError: null,
    });
    localStorage.setItem('ag_user_role', 'Parent');
    localStorage.setItem('ag_user_name', name);
  },

  // Logout
  logout: async () => {
    await firebaseLogout();
    localStorage.removeItem('ag_user_role');
    localStorage.removeItem('ag_user_name');
    set({
      user: null,
      userRole: null,
      userName: null,
      isAuthenticated: false,
      loginLoading: false,
      loginError: null,
    });
  },

  // Clear login error
  clearError: () => set({ loginError: null }),

  // Initialize auth listener — called once on app mount
  initAuth: () => {
    const unsubscribe = onAuthChange((firebaseUser) => {
      if (firebaseUser) {
        const savedRole = localStorage.getItem('ag_user_role');
        const savedName = localStorage.getItem('ag_user_name');
        set({
          user: firebaseUser,
          userRole: savedRole || 'Teacher',
          userName: savedName || firebaseUser.displayName || firebaseUser.email?.split('@')[0] || 'User',
          isAuthenticated: true,
          isLoading: false,
        });
      } else {
        set({
          user: null,
          userRole: null,
          userName: null,
          isAuthenticated: false,
          isLoading: false,
        });
      }
    });
    return unsubscribe;
  },
}));

export default useAuthStore;
