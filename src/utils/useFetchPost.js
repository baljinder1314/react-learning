import { useEffect, useState } from "react";

const useFetchPost = () => {
  const [data, setData] = useState();

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    const data = await fetch("https://dummyjson.com/posts?limit=20");
    const jsonData = await data.json();
    setData(jsonData);
    // console.log(jsonData)
  };
  return data;
};

export default useFetchPost;
