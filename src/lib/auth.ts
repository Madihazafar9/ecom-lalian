import jwt from "jsonwebtoken"

const SECRET = process.env.JWT_SECRET || "secret"

export function createToken(email: string) {
  return jwt.sign({ email }, SECRET, {
    expiresIn: "1d",
  })
}

export function verifyToken(token: string) {
  try {
    return jwt.verify(token, SECRET)
  } catch {
    return null
  }
}