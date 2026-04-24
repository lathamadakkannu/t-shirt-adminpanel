import { useRouteError } from "react-router-dom";

const ErrorPage = () => {
  const error = useRouteError();

  const errorData = error.data ? JSON.parse(error.data) : null;

  console.log("Error", error);
  let title = "An error Occured";
  let message = "Something went wrong!";

  if (error.status === 500) {
    message = errorData.message;
  }

  if (error.status === 404) {
    title = "Not Found";
    message = "Could not find Resource.";
  }
  return (
    <div style={{ textAlign: "center" }}>
      <h1> {title} </h1>
      <h3>{message}</h3>
    </div>
  );
};

export default ErrorPage;
