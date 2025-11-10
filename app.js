const express = require('express');
const router = express.Router();
const allRoute = require('./src/module/user/user.route')


router.use('/user', allRoute);

module.exports = router;

