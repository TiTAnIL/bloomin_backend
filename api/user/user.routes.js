const express = require('express')
const { requireAuth, requireAdmin } = require('../../middlewares/requireAuth.middleware')
const { getUser, getUsers, deleteUser, updateUser } = require('./user.controller')
const router = express.Router()

router.use(requireAuth)

router.get('/user', getUsers)
router.get('/user/:id', getUser)
router.put('/user/:id', updateUser)
router.delete('/user/:id', requireAdmin, deleteUser)

module.exports = router
