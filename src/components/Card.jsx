import { useDispatch } from "react-redux";
import useOfflineStatus from "../utils/useOfflineStatus";
import { addIems, removeItems } from "../slices/cardSlice";

function Card(cardInfo) {
  const { name, image, cuisine, rating, reviewCount } = cardInfo.cardInfo;
  // console.log(cardInfo.cardInfo);
  const dispatch = useDispatch();
  const status = useOfflineStatus();

  const handleAddItem = () => {
    dispatch(addIems(cardInfo.cardInfo));
  };

  const handleRemoveItem = (e) => {

    dispatch(removeItems(cardInfo.cardInfo.id));
  };

  if (status === false) {
    return <h1>you connect is lost</h1>;
  }

  return (
    <div className="cardContainer w-60 p-2  border-transparent  hover:border-gray-900 transition-all duration-300 ease-in-out bg-blue-600/40 border-2">
      <div className="card mb-2">
        <div className="cardImage">
          <img src={image} className="w-full" alt="" />
        </div>
      </div>

      <div className="imageInfo">
        <span className="font-black block">{name}</span>
        <span className="font-black block">{reviewCount}</span>
        <span className="font-semibold block">{rating}</span>
        <span className={`font-medium block `}>{cuisine}</span>
        <div className="flex">
          <button
            className="border flex-1 px-4 py-2 cursor-pointer hover:bg-green-500"
            onClick={handleAddItem}
          >
            Add
          </button>
          <button
            className="border px-4 flex-1 py-2 cursor-pointer hover:bg-green-500"
            onClick={handleRemoveItem}
          >
            Remove
          </button>
        </div>
      </div>
    </div>
  );
}

export const isPromoted = (Card) => {
  return (props) => {
    return (
      <>
        <div className="relative">
          <div className="absolute bg-black text-white -left-2 py-1 px-2 font-semibold">
            Promoted
          </div>
          <Card {...props} />
        </div>
      </>
    );
  };
};

export default Card;
