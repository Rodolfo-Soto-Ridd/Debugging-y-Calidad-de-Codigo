// En Sources panel:
// Right-click en línea → Add conditional breakpoint
// Condition: user.role === 'admin' && action === 'delete'

// O en código:
if (user.role === 'admin' && action === 'delete') {
  debugger; // Solo para admins eliminando
}