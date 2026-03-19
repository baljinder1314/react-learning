import { useState } from "react";
import useFetchPost from "../utils/useFetchPost";
import Post from "./Post";

const PostContainer = () => {
  const data = useFetchPost();
  const [show, setShow] = useState(null);
  
  return (
    <div className="postContainer flex gap-10 items-center  my-10 flex-col">
      {data?.posts?.map((p, i) => (
        <Post
          {...p}
          show={show === i ? true : false}
          setShow={() => setShow(show === i ? null : i)}
        />
      ))}
    </div>
  );
};

export default PostContainer;
