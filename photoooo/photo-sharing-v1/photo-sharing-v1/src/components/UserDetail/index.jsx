import React, { useEffect, useState } from "react";
import fetchModel from "../../lib/fetchModelData";
import {Typography} from "@mui/material";

import "./styles.css";
import { useParams, Link } from "react-router-dom";

/**
 * Define UserDetail, a React component of Project 4.
 */
function UserDetail() {
  const { userId } = useParams();

  const [user, setUser] = useState(null);

  useEffect(() => {
    fetchModel(`/user/${userId}`)
      .then((data) => {
        setUser(data);
      })
      .catch((err) => {
        console.error(err);
      });
  }, [userId]);

  if (!user) {
    return <Typography>Loading...</Typography>;
  }

  return (
    <div>
      <Typography variant="h4">
        {user.first_name} {user.last_name}
      </Typography>

      <Typography variant="body1">
        <b>Location:</b> {user.location}
      </Typography>

      <Typography variant="body1">
        <b>Occupation:</b> {user.occupation}
      </Typography>

      <Typography variant="body1">
        <b>Description:</b> {user.description}
      </Typography>

      <br />

      <Link to={`/photos/${user._id}`}>
        View Photos
      </Link>
    </div>
  );
}

export default UserDetail;
