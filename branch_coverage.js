// ❌ Cobertura incompleta de branches
function getDiscount(price, isVip) {
  if (isVip) {           // Branch 1: true
    return price * 0.1;  // Esta línea se cubre
  } else {               // Branch 2: false (NUNCA se ejecuta)
    return 0;            // Esta línea NO se cubre
  }
}

// ✅ Cobertura completa
describe('getDiscount', () => {
  test('aplica descuento para VIP', () => {
    expect(getDiscount(100, true)).toBe(10); // Branch true
  });

  test('no aplica descuento para no VIP', () => {
    expect(getDiscount(100, false)).toBe(0); // Branch false
  });
});