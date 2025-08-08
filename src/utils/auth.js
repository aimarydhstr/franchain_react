export const isAuthenticated = () => {
  return !!localStorage.getItem('token');
};

export const getRoleFromToken = () => {
  return localStorage.getItem('role');
};

export const getStatus = () => {
  return localStorage.getItem('status');
};

export const getVerified = () => {
  return localStorage.getItem('verified');
};
