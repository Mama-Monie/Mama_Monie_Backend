const crypto = require('crypto')

// ─────────────────────────────────────────────────────────────────────────────
// TEST / DEMO SETUP (Kora sandbox, not live)
//
// Kora's webhook is optional for the demo. Donations are confirmed by
// GET /donations/verify?reference=...  (verifyDonation asks Kora directly,
// and that works on localhost with no extra setup).
//
// This file only matters if you also want Kora to push webhooks to your server.
// Kora can only reach a public URL, so on localhost that needs a tunnel (ngrok).
//
// DATA FROM KORA (put it in .env, never in this file):
//   KORA_SECRET = your TEST secret key (starts with sk_test_)
//                 Kora dashboard -> Settings -> API Configuration -> API Keys
//   Kora signs webhooks with this same secret key. There is no separate webhook key.
//
// SWITCH (in .env):
//   KORA_VERIFY_WEBHOOK=false  -> skip the signature check (simplest for the demo)
//   KORA_VERIFY_WEBHOOK=true   -> check the signature (use this if the app ever goes live)
// ─────────────────────────────────────────────────────────────────────────────

exports.verifyKoraSignature = (req, res, next) => {
    try {
        if (process.env.KORA_VERIFY_WEBHOOK === 'false') {
            return next()
        }

        const signature = req.headers['x-korapay-signature']
        const data = req.body && req.body.data

        if (!signature || !data) {
            return res.status(401).json({
                message: 'Invalid webhook request'
            })
        }

        // Kora signs ONLY the "data" object (HMAC SHA-256, hex) with the secret key
        const expectedSignature = crypto
            .createHmac('sha256', process.env.KORA_SECRET)
            .update(JSON.stringify(data))
            .digest('hex')

        const received = Buffer.from(signature)
        const expected = Buffer.from(expectedSignature)

        if (received.length !== expected.length || !crypto.timingSafeEqual(received, expected)) {
            return res.status(401).json({
                message: 'Invalid webhook signature'
            })
        }

        next()
    } catch (error) {
        res.status(500).json({
            error: error.message
        })
    }
}