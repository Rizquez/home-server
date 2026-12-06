import { isRouteErrorResponse, useNavigate, useRouteError } from "react-router";
import { paths } from "@/routes/paths";

export default function useRouteErrorPage() {
  const navigate = useNavigate();
  const error = useRouteError();

  const status = isRouteErrorResponse(error) ? error.status : 500;

  const title = status === 404 ? "Page not found" : "Something went wrong";

  const description =
    status === 404
      ? "The page you are looking for does not exist or may have been moved."
      : "An unexpected error occurred. Please try again later.";

  const goHome = () => {
    navigate(paths.home.href, {
      replace: true,
    });
  };

  return {
    status,
    title,
    description,
    goHome,
  };
}
