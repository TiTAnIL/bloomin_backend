const express = require('express')
const cors = require('cors')
const path = require('path')
const cookieParser = require('cookie-parser')
const config = require('./config')

const app = express()
const http = require('http').createServer(app)
const logger = require('./services/logger.service')

app.use(cookieParser())
app.use(express.json())
app.use(express.static(path.resolve(__dirname, 'public')))

if (config.isProduction) {
    logger.info('Running in production mode')
} else {
    logger.info('Running in development mode')
    app.use(cors({
        origin: config.devOrigins,
        credentials: true,
    }))
}

const plantRoutes = require('./api/plant/plant.routes')
const authRoutes = require('./api/auth/auth.routes')
const userRoutes = require('./api/user/user.routes')
const { setupSocketAPI } = require('./services/socket.service')
const setupAsyncLocalStorage = require('./middlewares/setupAls.middleware')

app.all('*', setupAsyncLocalStorage)

app.use((req, res, next) => {
    res.setHeader('Content-Security-Policy', "default-src 'self' http://localhost:3030")
    next()
})

app.use('/plants', plantRoutes)
app.use('/auth', authRoutes)
app.use('/user', userRoutes)
setupSocketAPI(http)

app.get('/**', (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'index.html'))
})

const port = process.env.PORT || 3030

if (require.main === module) {
    http.listen(port, () => {
        logger.info('Server is running on port: ' + port)
    })
}

module.exports = { app, http }
