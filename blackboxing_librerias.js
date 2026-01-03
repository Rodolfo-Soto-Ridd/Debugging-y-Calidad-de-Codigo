// En DevTools Console
// Ignorar código de node_modules
// Settings → Blackboxing → Add pattern: node_modules

// O programáticamente
// Ignorar archivos específicos
function debugOnlyMyCode() {
  // Solo debuggear código propio
  if (new Error().stack.includes('node_modules')) {
    return;
  }
  debugger;
}