// ❌ Sin cobertura
function isAdult(age) {
  return age >= 18; // Esta línea nunca se ejecuta en tests
}

// ✅ Con cobertura completa
describe('isAdult', () => {
  test('retorna true para edad >= 18', () => {
    expect(isAdult(18)).toBe(true);  // Cubre línea 2
    expect(isAdult(25)).toBe(true);  // Cubre línea 2
  });

  test('retorna false para edad < 18', () => {
    expect(isAdult(17)).toBe(false); // Cubre línea 2
    expect(isAdult(10)).toBe(false); // Cubre línea 2
  });
});