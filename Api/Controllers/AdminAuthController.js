const router = require('express').Router();
const Admin = require('../Models/AdminModel');
const jwt = require('jsonwebtoken')
const sha1 = require('sha1')


router.post("/", async (req, res) => {
  try {
    let { email, password } = req.body;
    let access_secret = "SOME_SECRET";
    let data = await Admin.find({ email: email });
    // console.log(data)
    if (data) {
      if (data[0].password == sha1(password)) {
        // console.log(data[0].password)
        let token = await jwt.sign({ email: email, userType: "Admin" }, access_secret);
        res.status(200).json({ message: 'Success', token: token });
      } else {
        res.status(401).json({ message: 'Wrong password', error: 'type-2' })
      }
    } else {
      res.status(404).json({ message: 'Email not found', error: 'type-1' })
    }
  } catch (error) {

  }
})

module.exports = router