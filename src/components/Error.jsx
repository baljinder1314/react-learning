import { useRouteError } from "react-router-dom";

const Error = () => {
  const error = useRouteError();

  return (
    <div className="flex flex-col items-center justify-center h-screen">
      <h1 className="text-6xl font-bold text-red-500 mb-4">
        <p>{error.statusText || error.message}</p>
      </h1>
      <p className="text-xl text-gray-600">{error?.status}</p>
      <p className="text-xl text-gray-600">{error?.data}</p>
    </div>
  );
};
export default Error;
