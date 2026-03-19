import React from "react";

class UserClass extends React.Component {
  constructor(data) {
    super(data);
  }

  componentDidMount() {}

  componentWillUnmount() {}

  render() {
    const { name, location, cell, picture } = this.props;
    return (
      <div className="capitalize userCard w-80 border-4 border-transparent  p-4  hover:border-4 hover:border-gray-700 transition-all duration-500  ">
        <img
          src={picture}
          alt="Does not have picture"
          className="w-full pb-3"
        />
        <p className="capitalize text-2xl font-black">Name :{name}</p>
        <p className="capitalize text-xl font-bold">Location: {location}</p>

        <p className="capitalize text-xl font-bold">Contect : {cell}</p>
      </div>
    );
  }
}

export const isExperienced = (UserClass) => {
  return (props) => {
    return (
      <div className="relative">
        <div className="absolute bg-green-500 text-white -left-2 py-1 px-2 font-semibold">
          Experienced
        </div>
        <UserClass {...props}/>
      </div>
    );
  };
};

export default UserClass;
