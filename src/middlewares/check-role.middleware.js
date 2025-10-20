const checkRole = (req, res, next) => {
  const { rol } = req.body

  if (rol === "admin") {
    next()
  } else {
    res.status(401).send("ERROR: No tienes permisos para realizar esta accion")
  }
}
