import express from "express";
const router = express.Router();


import error from "../utilities/error.js";
import comments from "../data/comments.js"


// import posts from "../data/posts.js";

router.route("/")
.get((req, res) => {
     const comment = [{
        id: comments.length + 1,
        userId: req.body.userId,
        postId: req.body.postId,
        body: req.body.body
    }];
  
}).post((req, res, next) => {
    const comment = [{
        id: comments.length + 1,
        userId: req.body.userId,
        postId: req.body.postId,
        body: req.body.body
    }];
    // console.log(1)
    comments.push(comment)
    res.json(comment)
    next();
})



export default router;
