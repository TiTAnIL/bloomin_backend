const authService = require('../api/auth/auth.service')

describe('auth.service', () => {
    test('getLoginToken and validateToken round-trip', () => {
        const user = { _id: 'abc123', username: 'test', fullname: 'Test User' }
        const token = authService.getLoginToken(user)
        const validated = authService.validateToken(token)
        expect(validated).toEqual(user)
    })

    test('validateToken returns null for invalid token', () => {
        expect(authService.validateToken('invalid-token')).toBeNull()
    })

    test('validateToken returns null when token is missing', () => {
        expect(authService.validateToken(null)).toBeNull()
        expect(authService.validateToken(undefined)).toBeNull()
    })
})
