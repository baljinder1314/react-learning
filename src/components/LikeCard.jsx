import { useDispatch, useSelector } from "react-redux";
import Card from "./Card";
import { clearCard } from "../slices/cardSlice";
const LikeCard = () => {
  const data = useSelector(state=>state.card.data)
  const dispatch = useDispatch();

  const handleClear = (e) => {

    dispatch(clearCard());
  };
  return (
    <>
      <div className="text-center py-10 ">
        <button
          onClick={handleClear}
          className="border border-black hover:bg-blue-700 text-white bg-black rounded-2xl px-4 py-2"
        >
          clear card
        </button>
      </div>
      <div className="text-center p-10 m-10 flex gap-10 flex-wrap">
        {data.map((item) => (
          <Card key={item?.id} cardInfo={item} />
        ))}
      </div>
    </>
  );
};
export default LikeCard;
