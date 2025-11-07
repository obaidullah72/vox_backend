const express = require('express');
const unauthorizedRoutes = require("./unauthorized/index.routes")
const { authorizedRoutes } = require("./authorized/index.routes");
const { authenticateToken } = require('../middleware/auth');


const myAppRoutes = express.Router();

myAppRoutes.use(unauthorizedRoutes);
// auth middleware added
myAppRoutes.use(authenticateToken)

myAppRoutes.use(authorizedRoutes);

module.exports = myAppRoutes;

