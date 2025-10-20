import { Router } from "express";
import { USERS } from "../../ddbb.js";

const authRoutes = Router();

authRoutes.post('/login', (req, res) => {
  const { username, password } = req.body

  if (!username || username === "") {
    res.sendStatus(400).send("ERROR: El nombre no cumple el fomato esperado")
  }

  if (!password || password === "") {
    res.sendStatus(400).send("ERROR: La password no cumple el fomato esperado")
  }

  const user = USERS.find(user => user.username === username && user.password === password)

  if (!user) {
    res.status(401).send("ERROR: Credenciales incorrectas")
  }

  res.status(200).send({ user })
})

authRoutes.post('/admin', checkRole, (_req, res) => {
  res.status(200).send("Acceso concedido. Sos administrador")
})

export default authRoutes
