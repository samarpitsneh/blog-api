//title must be 5 char
//content must be 20 char


const validatePost = (req, res, next) => {
    const { title, content } = req.body;
    const error = [];


    if (!title || title.trim.length() < 5) {
        error.push("title must be 5 char");
    }

    if (!content || content.trim.length() < 20) {
        error.push("content must be 20 char");
    }

    if (error.length > 0) {
        return res.status(400).json({
            message: "validation error",
            error: error
        })
    }
    next();
}

const validateUser = (req, res, next) => {

    const { name, email, password } = req.body;

    const error = [];

    if (!name || name.trim().length() < 3) {
        error.push("name must be 3 char");
    }

    if (!email || !/\S+@\S+\.\S/.test(email)) {
        error.push("email must be valid ");
    }

    if (!password || password.trim().length() < 8) {
        error.push("password must be 5 char");
    }

    if (error.length > 0) {
        return res.status(400).json({
            message: "validation error",
            error: error
        })
    }
    next();
}

module.exports = { validatePost, validateUser };
