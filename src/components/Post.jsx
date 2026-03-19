import React, { useContext } from "react";
import UserContext from "../utils/UserContext";

const Post = ({ title, reactions, body, show, setShow }) => {
  const { userInfo } = useContext(UserContext);
  return (
    <div className="post w-6/12 border p-3">
      <div
        className="flex justify-between mb-5 cursor-pointer"
        onClick={setShow}
      >
        <div className="text-2xl">{title}</div>
        <div>{show ? "⬆️" : "⬇️"}</div>
      </div>

      {show && (
        <div>
          <div className="text-gray-500">{body}</div>

          <div>
            <span>Likes: {reactions?.likes}</span>{" "}
            <span>Dislikes: {reactions?.dislikes}</span>
            <span>User: {userInfo}</span>
          </div>
        </div>
      )}
    </div>
  );
};

export default Post;
