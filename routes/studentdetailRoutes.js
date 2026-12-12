const express = require("express");
const router = express.Router();

const { handleSubmit } = require("../controllers/studentdetailcontroller");

router.post("/",handleSubmit);

module.exports = router;