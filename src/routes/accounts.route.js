import { Router } from "express";
import { USERS } from "../../ddbb.js";
import { createUser, deleteUser, getUser, getUsers, updateUser } from "../controllers/account.controller.js";

const accountsRoutes = Router();


/*
 * Ruta para obtener todas las cuentas de los usuarios
*/
accountsRoutes.get("/", getUsers)

/*
 * Ruta para obtener una cuenta de un usuario
*/
accountsRoutes.get("/:id", getUser)

/*
 * Ruta para crear una cuenta
*/
accountsRoutes.post("/", createUser)

/*
 * Ruta para actualizar una cuenta
*/
accountsRoutes.put("/:id", updateUser)

/*
 * Ruta para eliminar una cuenta
*/
accountsRoutes.delete("/:id", deleteUser)

export default accountsRoutes
