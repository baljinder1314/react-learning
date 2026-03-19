import Simmer from "./Simmer";
import Card, { isPromoted } from "./Card";
import useFetchData from "../utils/useFetchData";
import { useContext } from "react";
import UserContext from "../utils/UserContext";
import { useGetUsersQuery } from "../slices/foodApiSlice";

const CardShower = () => {

  const { data, error, isLoading } = useGetUsersQuery(10);

  if (isLoading) {
    console.log(isLoading);
  }
  if (error) {
    return <h1 className="text-5xl">{error}</h1>;
  }
  console.log();

  const PromotedCard = isPromoted(Card);

  const { userInfo, setState } = useContext(UserContext);

  return (
    <>
      <input
        type="text"
        value={userInfo}
        onChange={(e) => setState(e.target.value)}
        className="border p-4 "
      />
      <section className="main  flex flex-wrap gap-8 justify-center my-8 w-full">
        {isLoading ? (
          <Simmer />
        ) : (
          data?.recipes.map((data) =>
            //
            data?.isPromoted ? (
              <PromotedCard key={data?.id} cardInfo={data} />
            ) : (
              <Card key={data?.id} cardInfo={data} />
            ),
          )
        )}
      </section>
    </>
  );
};

export default CardShower;
