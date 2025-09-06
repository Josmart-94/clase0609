const express = require("express");
const router = express .Router();
const controller = requiere ("../controllers/categorias.controller");
router.get("/, controller.index");
router.get("/:id",controller.show);
module.exports = router;