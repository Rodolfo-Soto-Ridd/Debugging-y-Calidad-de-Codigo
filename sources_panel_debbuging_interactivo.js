// Breakpoints estratégicos
function processUser(user) {
  debugger; // Breakpoint automático

  if (!user.name) {
    console.error('Usuario sin nombre:', user);
    return false;
  }

  // Conditional breakpoint: user.id === '123'
  validateUser(user);
  saveUser(user);

  return true;
}