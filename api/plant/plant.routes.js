const express = require('express')
const { requireAuth, requireAdmin } = require('../../middlewares/requireAuth.middleware')
const { log } = require('../../middlewares/logger.middleware')
const { addPlant, getPlants, updatePlant, deletePlant, getPlantById, getPlantsByCategory } = require('./plant.controller')
const router = express.Router()

router.get('/categories', log, getPlantsByCategory)
router.get('/', log, getPlants)
router.get('/:plantId', log, getPlantById)
router.post('/', requireAuth, log, addPlant)
router.put('/:plantId', requireAuth, log, updatePlant)
router.delete('/:plantId', requireAuth, log, deletePlant)

module.exports = router
