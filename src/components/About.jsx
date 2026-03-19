//

import React from "react";
import UserClass, { isExperienced } from "../ClassComponent/UserClass";
import Simmer, { SimmerClass } from "./Simmer";

class About extends React.Component {
  constructor(props) {
    super(props);

    this.state = {
      userInfo: [],
    };
  }

  async componentDidMount() {
    const data = await fetch("https://randomuser.me/api/?results=50");
    const jsonDadta = await data.json();

    const twoYearExperience = jsonDadta.results.map((item) => ({
      ...item,
      experience: Math.floor(Math.random() * 10 + 1) > 6,
    }));
    this.setState({
      userInfo: twoYearExperience,
    });
  }

  render() {
    const { userInfo } = this.state;

    const Experienced = isExperienced(UserClass);
    return (
      <div className="AboutContainer">
        <h1 className="text-3xl font-bold text-center py-4">
          This is about page
        </h1>
        <div className="flex flex-wrap  gap-8 justify-center items-center ">
          {userInfo.length > 0 ? (
            userInfo.map((item) =>
              item?.experience ? (
                <Experienced
                  name={item.name.first}
                  location={item.location.city}
                  picture={item.picture.large}
                  cell={item.cell}
                />
              ) : (
                <UserClass
                  name={item.name.first}
                  location={item.location.city}
                  picture={item.picture.large}
                  cell={item.cell}
                />
              ),
            )
          ) : (
            <SimmerClass />
          )}
        </div>
      </div>
    );
  }
}

export default About;
