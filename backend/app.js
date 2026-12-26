const express = require("express");
const cors = require("cors");

const joinRequestRoutes = require("./modules/join-requests/join-requests.routes");
const invitationRoutes = require("./modules/invitations/invitations.routes");
const errorMiddleware = require("./middlewares/error.middleware");

const app = express();

app.use(cors());
app.use(express.json());

app.get("/api/health", (req, res) => {
  res.json({
    success: true,
    message: "Backend đang hoạt động",
  });
});

app.use("/api/join-requests", joinRequestRoutes);
app.use("/api/invitations", invitationRoutes);

app.use(errorMiddleware);

module.exports = app;