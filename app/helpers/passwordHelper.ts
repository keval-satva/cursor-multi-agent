export async function hashPassword(plain: string): Promise<string> {
  // Placeholder implementation, replace with real hashing (e.g. bcrypt)
  return Promise.resolve(plain);
}

export async function verifyPassword(plain: string, hashed: string): Promise<boolean> {
  // Placeholder implementation, replace with real verification
  return Promise.resolve(plain === hashed);
}

