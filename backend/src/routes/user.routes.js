const express = require("express")
const userController = require("../controllers/user.controller");
const identifyUser = require("../middleware/auth.middleware");


const userRouter = express.Router()

// POST route to follow a user by username (/api/user/follow/:userId) - Protected by identifyUser middleware
userRouter.post("/follow/:userId",identifyUser,userController.followUserController);

// POST route to unfollow a user by username (/api/user/unfollow/:userId) - Protected by identifyUser middleware
userRouter.post("/unfollow/:userId",identifyUser,userController.unfollowController);
// GET routes to a user accepted or rejected the follow request (/api/user/pending)
userRouter.get("/pending",identifyUser,userController.getPendingRequestsController);


//POST /api/user/accept/:followId
userRouter.post("/accept/:followId",identifyUser,userController.acceptFollowController);

//Post - /api/user/reject/:followId
userRouter.post("/reject/:followId",identifyUser,userController.rejectFollowController);


module.exports = userRouter;