const express = require('express');
const controller = require('../controllers/user.controller');

const router = express.Router();

router.post('/signup', controller.signup);
router.get('/by-email', controller.getByEmail);
router.put('/:id', controller.upsertUser);
router.get('/:id', controller.getById);

module.exports = router;
