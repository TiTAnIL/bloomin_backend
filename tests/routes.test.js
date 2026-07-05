jest.mock('../services/db.service', () => ({
    getCollection: jest.fn().mockResolvedValue({
        aggregate: jest.fn().mockReturnValue({
            toArray: jest.fn().mockResolvedValue([]),
        }),
        findOne: jest.fn().mockResolvedValue(null),
    }),
}))

const request = require('supertest')
const { app } = require('../server')

describe('API route auth', () => {
    test('POST /plants returns 401 without auth', async () => {
        const res = await request(app).post('/plants').send({ name: 'Test Plant' })
        expect(res.status).toBe(401)
    })

    test('PUT /plants/:plantId returns 401 without auth', async () => {
        const res = await request(app)
            .put('/plants/507f1f77bcf86cd799439011')
            .send({ name: 'Updated Plant' })
        expect(res.status).toBe(401)
    })

    test('DELETE /plants/:plantId returns 401 without auth', async () => {
        const res = await request(app).delete('/plants/507f1f77bcf86cd799439011')
        expect(res.status).toBe(401)
    })

    test('GET /user/user returns 401 without auth', async () => {
        const res = await request(app).get('/user/user')
        expect(res.status).toBe(401)
    })

    test('GET /plants is publicly accessible', async () => {
        const res = await request(app).get('/plants')
        expect(res.status).toBe(200)
        expect(Array.isArray(res.body)).toBe(true)
    })
})
