const express = require("express");
const Photo = require("../db/photoModel");
const User = require("../db/userModel");

const router = express.Router();

// GET /photosOfUser/:id
router.get("/photosOfUser/:id", async (req, res) => {
  try {
    const user = await User.findById(req.params.id);

    if (!user) {
      return res.status(400).json({
        message: "User not found",
      });
    }

    const photos = await Photo.find({
      user_id: req.params.id,
    });

    const result = [];

    for (const photo of photos) {
      const photoData = {
        _id: photo._id,
        user_id: photo.user_id,
        file_name: photo.file_name,
        date_time: photo.date_time,
        comments: [],
      };

      for (const comment of photo.comments) {
        const commentUser = await User.findById(
          comment.user_id,
          "_id first_name last_name"
        );

        photoData.comments.push({
          _id: comment._id,
          comment: comment.comment,
          date_time: comment.date_time,
          user: commentUser,
        });
      }

      result.push(photoData);
    }

    res.json(result);
  } catch (err) {
    res.status(400).json({
      message: "Invalid user id",
    });
  }
});

module.exports = router;
