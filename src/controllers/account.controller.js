import { USERS } from "../../ddbb.js";

const getUsers = (_req, res) => {
  res.status(200).send(USERS)
}

const getUser = (req, res) => {
  const { id } = req.params
  const user = USERS.find(user => user.id === Number(id))
  res.status(200).send({ user })
}

const createUser = (req, res) => {
  const { name, password } = req.body

  if (!name || name === "") {
    res.sendStatus(400).send("ERROR: El nombre no cumple el fomato esperado")
  }

  if (!password || password === "") {
    res.sendStatus(400).send("ERROR: La password no cumple el fomato esperado")
  }

  const id = USERS[USERS.length - 1].id + 1
  const user = { id, name, password }
  USERS.push(user)

  res.status(201).send({ mensaje: "Cuenta creada", user })
}

const updateUser = (req, res) => {
  const { id } = req.params
  const { name, password } = req.body

  if (!name || name === "") {
    res.sendStatus(400).send("ERROR: El nombre no cumple el fomato esperado")
  }

  if (!password || password === "") {
    res.sendStatus(400).send("ERROR: La password no cumple el fomato esperado")
  }


  USERS.map(user => {
    if (user.id === Number(id)) {
      user.name = name
      user.password = password
    }
    return user
  })

  res.status(200).send({ mensaje: "Cuenta actualizada" })
}

const deleteUser = (req, res) => {
  const { id } = req.params

  USERS.map((user) => {
    if (user.id !== Number(id)) return user
  })

  res.status(200).send({ mensaje: "Cuenta eliminada" })
}


export { getUsers, getUser, createUser, updateUser, deleteUser }
