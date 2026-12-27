const express = require('express').Router();

const router = express;

const { getUsers, getUserById } = require('../controllers/users.controller');


router.get('/', getUsers); 
router.get('/:id',getUserById);


module.exports = router;