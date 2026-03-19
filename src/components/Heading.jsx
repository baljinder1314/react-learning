import React, { useContext, useEffect, useState } from "react";
import { Link } from "react-router-dom";
import useOfflineStatus from "../utils/useOfflineStatus";
import UserContext from "../utils/UserContext";
import { useSelector, useDispatch } from "react-redux";

const Heading = () => {
  const [btnState, setBtnState] = useState("Login");
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const status = useOfflineStatus();

  const data = useSelector((state) => state.card.data);
  console.log(data);

  return (
    <header className="navContainer  h-18 items-center text-xl  z-40 shadow-xl sticky top-0 bg-white flex justify-between px-10">
      <div className="logoName text-xl lg:text-2xl capitalize font-semibold ">
        baljinder Singh
      </div>

      <div
        className="hamburger absolute right-10 text-3xl block lg:hidden "
        onClick={() => setIsMenuOpen(!isMenuOpen)}
      >
        ☰
      </div>

      <div className="linkContainer">
        <ul
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          className={`font-medium flex  lg:flex-row  flex-col absolute lg:static   left-0 px-10  w-full lg:w-auto bg-white lg:bg-transparent text-center  gap-4 py-8 lg:py-0 ${isMenuOpen ? "block top-18" : "hidden -top-150"}  transition-all duration-1000 ease-in-out z-10`}
        >
          <li>{status ? "Online 💚" : "Offline ❤️"}</li>
          <li>
            <Link to={`/`}> Home</Link>
          </li>
          <li>
            <Link to={`/about`}>About</Link>
          </li>
          <li>
            <Link to={`/projects`}> Project</Link>
          </li>
          <li>
            <Link to={`/posts`}> Posts</Link>
          </li>
          <li>
            <Link to={`/contect`}> Contect</Link>
          </li>
          <li>
            <Link to={`/likeCard`}>card ({data.length})</Link>
          </li>
          <li>
            <Link to={`/grocery`}> Grocery</Link>
          </li>
          <li>
            <h1>{data}</h1>
          </li>

          <button
            onClick={() =>
              btnState === "Login"
                ? setBtnState("Logout")
                : setBtnState("Login")
            }
            className="bg-blue-500/30 px-3 "
          >
            {btnState}
          </button>
        </ul>
      </div>
    </header>
  );
};

export default Heading;
