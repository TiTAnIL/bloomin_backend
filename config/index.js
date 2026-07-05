const dbName = process.env.DB_NAME || 'bloomin'

function getMongoUri() {
    if (process.env.MONGODB_URI) return process.env.MONGODB_URI

    const dbUserName = process.env.DB_USER
    const dbPassword = process.env.DB_PASS
    if (dbUserName && dbPassword) {
        const host = process.env.DB_HOST || 'cluster0.idvstym.mongodb.net'
        return `mongodb+srv://${dbUserName}:${dbPassword}@${host}/?retryWrites=true&w=majority`
    }

    return null
}

function getSecret() {
    const secret = process.env.SECRET1
    if (!secret && process.env.NODE_ENV === 'production') {
        throw new Error('SECRET1 environment variable is required in production')
    }
    return secret || 'Secret-Puk-1234'
}

const devOrigins = [
    'http://127.0.0.1:5173',
    'http://127.0.0.1:8080',
    'http://localhost:8080',
    'http://127.0.0.1:3000',
    'http://localhost:3000',
]

module.exports = {
    dbName,
    getMongoUri,
    getSecret,
    isProduction: process.env.NODE_ENV === 'production',
    devOrigins,
}
