import React, { useEffect, useState } from "react";
import fetchModel from "../../lib/fetchModelData";
import { Typography } from "@mui/material";

import "./styles.css";
import { useParams, Link } from "react-router-dom";

/**
 * Define UserPhotos, a React component of Project 4.
 */
function UserPhotos() {
  const { userId } = useParams();

  const [photos, setPhotos] = useState(null);
  useEffect(() => {
    fetchModel(`/photosOfUser/${userId}`)
      .then((data) => {
        setPhotos(data);
      })
      .catch((err) => {
        console.error(err);
      });
  }, [userId]);

  if (!photos) {
    return <Typography>Loading...</Typography>;
  }

  return (
    <div>
      {photos.map((photo) => (
        <div
          key={photo._id}
          style={{
            marginBottom: "40px",
            border: "1px solid #ccc",
            padding: "15px",
          }}
        >
          <img
            src={require(`../../images/${photo.file_name}`)}
            alt=""
            style={{
              maxWidth: "100%",
            }}
          />

          <Typography variant="body2">
            Created: {new Date(photo.date_time).toLocaleString()}
          </Typography>

          <Typography variant="h6" style={{ marginTop: "15px" }}>
            Comments
          </Typography>

          {photo.comments?.map((comment) => (
            <div
              key={comment._id}
              style={{
                marginBottom: "10px",
                paddingLeft: "10px",
              }}
            >
              <Link to={`/users/${comment.user._id}`}>
                {comment.user.first_name} {comment.user.last_name}
              </Link>

              <Typography variant="body2">{comment.comment}</Typography>

              <Typography variant="caption">
                {new Date(comment.date_time).toLocaleString()}
              </Typography>
            </div>
          ))}
        </div>
      ))}
    </div>
  );
}

export default UserPhotos;
