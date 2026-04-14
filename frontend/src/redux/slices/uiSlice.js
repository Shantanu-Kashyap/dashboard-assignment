import { createSlice } from '@reduxjs/toolkit';

const uiSlice = createSlice({
  name: 'ui',
  initialState: {
    sidebarOpen: true,
    theme: localStorage.getItem('theme') || 'light',
    notification: {
      show: false,
      type: 'info', // 'success', 'error', 'warning', 'info'
      message: '',
    },
  },
  reducers: {
    toggleSidebar: (state) => {
      state.sidebarOpen = !state.sidebarOpen;
    },
    setSidebarOpen: (state, action) => {
      state.sidebarOpen = action.payload;
    },
    setTheme: (state, action) => {
      state.theme = action.payload;
      localStorage.setItem('theme', action.payload);
    },
    showNotification: (state, action) => {
      state.notification = {
        show: true,
        type: action.payload.type || 'info',
        message: action.payload.message,
      };
    },
    hideNotification: (state) => {
      state.notification.show = false;
    },
  },
});

export const {
  toggleSidebar,
  setSidebarOpen,
  setTheme,
  showNotification,
  hideNotification,
} = uiSlice.actions;

export default uiSlice.reducer;
