const jwt = require('jsonwebtoken')
const tokenBlacklistModel = require('../models/blacklist.model')

async function authUser(req, res, next) {
    const token = req.cookies?.token

    if (!token) {
        return res.status(401).json({ message: 'Unauthorized' })
    }

    let decoded
    try {
        decoded = jwt.verify(token, process.env.JWT_SECRET)
    } catch {
        return res.status(401).json({ message: 'Invalid token' })
    }

    // Only hit the database once we know the token is genuine.
    try {
        const isBlacklisted = await tokenBlacklistModel.exists({ token })
        if (isBlacklisted) {
            return res.status(401).json({ message: 'Unauthorized' })
        }
    } catch (error) {
        return next(error)
    }

    req.user = decoded
    return next()
}

module.exports = { authUser }
