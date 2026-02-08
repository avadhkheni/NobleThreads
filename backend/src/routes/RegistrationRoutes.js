const express = require("express")
const authControllers = require("../controllers/Registration")
const routes = express.Router();

routes.post("/Registration",authControllers.register)

module.exports = routes