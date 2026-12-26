const express = require("express");
const router = express.Router();

const Controller = require("./join-requests.controller");
const authenticate = require("../../middlewares/auth.middleware");

router.use(authenticate);

router.post("/", Controller.create);

router.get("/mine", Controller.getMine);

router.get("/group/:groupId", Controller.getGroupRequests);

router.get("/:id", Controller.getDetail);

router.patch("/:id/respond", Controller.respond);

module.exports = router;