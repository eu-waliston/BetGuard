const express = require("express");
const router = express.Router();
const { createApiKey } = require("../controller/apiKeyController");

// Ex: criar chave com body: { "role": "admin", "days": 60 }
router.post("/api/keygen", createApiKey);

module.exports = router;
