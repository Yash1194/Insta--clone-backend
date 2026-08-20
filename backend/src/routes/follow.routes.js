const express = require("express")

const followRouter = express.Router();
const {followUserController,unfollowUserController,getFollowerController,getFolloweeController,getOtherUsersController} = require("../controllers/follow.controller")

const identifyUser = require("../middleware/auth.middleware")

followRouter.post(
"/:userId",
    identifyUser,

    followUserController
)
followRouter.delete(
    "/:userId",
    identifyUser,
    unfollowUserController
)
followRouter.get(
    "/:userId/followers",
    identifyUser,
    getFollowerController
)
followRouter.get(
    "/:userId/followees",
    identifyUser,
    getFolloweeController
)

followRouter.get(
    "/others",
    identifyUser,
    getOtherUsersController
)
module.exports = followRouter