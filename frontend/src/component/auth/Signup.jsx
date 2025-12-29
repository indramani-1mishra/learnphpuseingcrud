import React, { useState } from "react";
import UserRagister from "./UserRagister";
import { userSignInData } from "../helpercode/usersignindata";
import axios from "axios";

export default function Signup() {
  const [userinfo, setUserinfo] = useState({
    name: "",
    email: "",
    password: "",
  });

  const inputdata = userSignInData(setUserinfo, userinfo);

  const onsubmithandler1 = (e) => {
    e.preventDefault();

    const url =
      "http://localhost:8080/authusingphpandreact/backend/auth/ragister.php";

    axios
      .post(url, userinfo, {
        headers: {
          "Content-Type": "application/json",
        },
      })
      .then((res) => {
        console.log("response from backend", res.data);
        alert(res.data.message);

        // ✅ Reset form
        setUserinfo({
          name: "",
          email: "",
          password: "",
        });
      })
      .catch((err) => {
        console.log("error from backend", err);
        alert("Server error");
      });
  };

  return (
    <div className="p-4 mt-4">
      <UserRagister
        h1name="User Signup"
        submitButton="Register"
        inputdata={inputdata}
        onsubmithandler={onsubmithandler1}
        userinfo={userinfo}
      />
    </div>
  );
}
