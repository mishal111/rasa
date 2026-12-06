import { loginSchema, registerSchema } from '../schemas';

describe('loginSchema', () => {
  it('accepts valid login credentials', () => {
    const result = loginSchema.safeParse({
      username: 'emilys',
      password: 'password123',
    });

    expect(result.success).toBe(true);
  });

  it('rejects a short password', () => {
    const result = loginSchema.safeParse({
      username: 'emilys',
      password: '123',
    });

    expect(result.success).toBe(false);
    if (!result.success) {
      expect(result.error.issues[0]?.message).toBe('Password must be at least 6 characters');
    }
  });

  it('rejects a username shorter than 3 characters', () => {
    const result = loginSchema.safeParse({
      username: 'ab',
      password: 'password123',
    });

    expect(result.success).toBe(false);
  });
});

describe('registerSchema', () => {
  const validPayload = {
    firstName: 'Emily',
    lastName: 'Johnson',
    username: 'emilys',
    email: 'emily@example.com',
    password: 'password123',
    confirmPassword: 'password123',
  };

  it('accepts valid registration input', () => {
    const result = registerSchema.safeParse(validPayload);
    expect(result.success).toBe(true);
  });

  it('rejects a short password', () => {
    const result = registerSchema.safeParse({
      ...validPayload,
      password: '12345',
      confirmPassword: '12345',
    });

    expect(result.success).toBe(false);
  });

  it('rejects an invalid email address', () => {
    const result = registerSchema.safeParse({
      ...validPayload,
      email: 'not-an-email',
    });

    expect(result.success).toBe(false);
    if (!result.success) {
      expect(result.error.issues[0]?.path).toEqual(['email']);
    }
  });

  it('rejects mismatched confirmPassword', () => {
    const result = registerSchema.safeParse({
      ...validPayload,
      confirmPassword: 'differentPassword',
    });

    expect(result.success).toBe(false);
    if (!result.success) {
      expect(result.error.issues[0]?.path).toEqual(['confirmPassword']);
      expect(result.error.issues[0]?.message).toBe('Passwords do not match');
    }
  });

  it('rejects a username containing spaces', () => {
    const result = registerSchema.safeParse({
      ...validPayload,
      username: 'emily johnson',
    });

    expect(result.success).toBe(false);
    if (!result.success) {
      expect(result.error.issues[0]?.path).toEqual(['username']);
    }
  });
});
