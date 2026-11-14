const fs = require("fs");
const bcrypt = require("bcryptjs");
const env = fs.readFileSync(".env.local", "utf8");
const hash = env.match(/ADMIN_PASSWORD_HASH=['"]?([^'"\r\n]+)/)[1];
const password = process.argv[2];
console.log("match:", bcrypt.compareSync(password, hash));