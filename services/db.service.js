const MongoClient = require('mongodb').MongoClient
const config = require('../config')
const logger = require('./logger.service')

module.exports = {
    getCollection,
}

var dbConn = null

async function getCollection(collectionName) {
    try {
        const db = await connect()
        const collection = await db.collection(collectionName)
        return collection
    } catch (err) {
        logger.error('Failed to get Mongo collection', err)
        throw err
    }
}

async function connect() {
    if (dbConn) return dbConn

    const mongoUri = config.getMongoUri()
    if (!mongoUri) {
        throw new Error('MongoDB connection is not configured. Set MONGODB_URI or DB_USER/DB_PASS.')
    }

    try {
        const client = await MongoClient.connect(mongoUri)
        const db = client.db(config.dbName)
        dbConn = db
        return db
    } catch (err) {
        logger.error('Cannot Connect to DB', err)
        throw err
    }
}
