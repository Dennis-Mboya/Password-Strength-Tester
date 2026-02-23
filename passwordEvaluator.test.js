const { evaluatePassword } = require('../utils/passwordEvaluator');

describe('evaluatePassword', () => {
  it('returns Very Weak for empty password', () => {
    const res = evaluatePassword('');
    expect(res.label).toBe('Very Weak');
    expect(res.score).toBe(0);
  });

  it('penalizes common passwords', () => {
    const res = evaluatePassword('password');
    expect(res.feedback).toContain('Avoid using common passwords');
    expect(res.score).toBeLessThan(2);
  });

  it('recognizes a strong password', () => {
    const res = evaluatePassword('Abc123!@#xyz789');
    expect(res.label).toBe('Very Strong');
    expect(res.score).toBeGreaterThanOrEqual(5);
  });

  it('identifies missing character types', () => {
    const res = evaluatePassword('abcdefg');
    expect(res.feedback).toEqual(expect.arrayContaining([
      'Add uppercase letters',
      'Add numbers',
      'Add special characters'
    ]));
  });
});
