const adminAuth = (req, res, next) => {
    console.log("Admin Auth is Getting Checked");
    const token = 'xyz';
    const isAdminAuthorised = token === 'xyz';
    if (!isAdminAuthorised) {
        res.status(401).send("Unauthorized Access");
    } else {
        next();
    }
}

const userAuth = (req, res, next) => {
    console.log("User Auth is Getting Checked");
    const token = 'xyz';
    const isUserAuthorised = token === 'xyz';
    if (!isUserAuthorised) {
        res.status(401).send("Unauthorized Access");
    } else {
        next();
    }
}

module.exports = { adminAuth, userAuth };