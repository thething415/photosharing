import React, { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import fetchModel from "../../lib/fetchModelData";
import { AppBar, Toolbar, Typography } from "@mui/material";

import "./styles.css";

/**
 * Define TopBar, a React component of Project 4.
 */
function TopBar() {
  const location = useLocation();

  const [context, setContext] = useState("");

  useEffect(() => {
    const userMatch = location.pathname.match(/^\/users\/(.+)$/);
    const photoMatch = location.pathname.match(/^\/photos\/(.+)$/);

    if (userMatch) {
      fetchModel(`/user/${userMatch[1]}`)
        .then((user) => {
          setContext(`${user.first_name} ${user.last_name}`);
        })
        .catch(() => {
          setContext("");
        });
    } else if (photoMatch) {
      fetchModel(`/user/${photoMatch[1]}`)
        .then((user) => {
          setContext(`Photos of ${user.first_name} ${user.last_name}`);
        })
        .catch(() => {
          setContext("");
        });
    } else {
      setContext("");
    }
  }, [location]);

  return (
    <AppBar className="topbar-appBar" position="absolute">
      <Toolbar
        sx={{
          display: "flex",
          justifyContent: "space-between",
        }}
      >
        <Typography variant="h6">Khuất Văn Nam</Typography>

        <Typography variant="h6">{context}</Typography>
      </Toolbar>
    </AppBar>
  );
}

export default TopBar;
