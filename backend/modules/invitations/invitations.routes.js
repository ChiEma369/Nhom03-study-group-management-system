
const express = require("express");
const router = express.Router();

const Controller = require("./invitations.controller");
const authenticate = require("../../middlewares/auth.middleware");

router.use(authenticate);

router.post("/", Controller.send);
router.get("/incoming", Controller.getIncoming);
router.get("/sent", Controller.getSent);
router.get("/:id", Controller.getDetail);
router.patch("/:id/respond", Controller.respond);

module.exports = router;
