import { useEffect, useState } from "react";

const useFetchData = () => {
  const [data, setData] = useState([]);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const response = await fetch("https://dummyjson.com/recipes?limit=100");
      const data = await response.json();

      const updatedData = data?.recipes?.map((food) => ({
        ...food,
        isPromoted: Math.floor(Math.random() * 10 + 1) > 6,
      }));

      // console.log(updatedData);
      setData(updatedData);
    } catch (error) {
      console.log(error.message);
    }
  };

  return data;
};

export default useFetchData;
