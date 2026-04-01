const express = require("express");
const router = express.Router();
const fs = require("fs").promises;
const path = require("path");
const bcrypt = require("bcryptjs");
const { error } = require("console");

const { validateUser } = require("../middleware/validation");
const USER_FILE = path.join(__dirname, "../data/user.json");

async function readUsers() {
    try {
        const data = await fs.readFile(USER_FILE, "utf-8");
        return JSON.parse(data);
    } catch (error) {
        return [];
    }
}

async function writeUsers(users) {
    await fs.writeFile(USER_FILE, JSON.stringify(users, null, 2));

}
router.post("/register", validateUser, async (req, res) => {
    try {
        const { name, email, password } = req.body;

        const USERS = await readUsers();
        const user_exists = USERS.find(u => u.email === email);
        if (user_exists) {
            return res.status(400).json({
                error: "user already exists"
            })
        }
        const salt = bcrypt.genSalt(10);
        const hashPassword = await bcrypt.hash(password, 10);

        const newUser = {
            id: Date.now().toString(),
            name: name,
            email: email,
            password: hashPassword,
            createdAt: new Date().toISOString()
        }

        USERS.push(newUser);
        await writeUsers(USERS);

        const { password: _, newUserWithoutPass } = newUser;

        res.status(201).json({
            user: newUserWithoutPass,
            message: "user registered successfully"
        })


    } catch (error) {
        res.status(500).json({
            error: "server error",
        })
    }
})

router.post("/login", async (req, res) => {
    try {
        const { email, password } = req.body;

        //check if email and password is present 
        if (!email || !password) {
            return res.status(400).json({
                error: "email and password is required",
            })
        }

        const userList = readUsers();
        const userExists = userList.find(u => u.email === email)

        if (!userExists) {
            return res.status(401).json({
                error: "put valid email"
            })
        }

        //validate password

        const isValidPassword = await bcrypt.compare(password, userExists.password)

        if (!isValidPassword) {
            return res.status(401).json({
                error: "invalid credentials"
            })
        }

        const genToken = 'fake-jwt-token' + userExists.id;
        res.status(200).json({
            message: "login successfull",
            token: genToken,
            messgae: {
                id: userExists.id,
                name: userExists.name,
            }
        })
    } catch (error) {
        res.status(500).json({
            error: "server error",
        })
    }
})
module.exports = router;