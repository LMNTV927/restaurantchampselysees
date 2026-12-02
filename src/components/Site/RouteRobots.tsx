import { Helmet } from "react-helmet-async";
import { useLocation } from "react-router-dom";
import { isNoindexPath } from "@/lib/seoRouting";
import { isPublicPagePath } from "@/lib/publicRoutes";

// Head-only policy: booking, tracking and reservation components stay untouched.
export function RouteRobots() {
  const { pathname } = useLocation();
  const noindex = isNoindexPath(pathname) || !isPublicPagePath(pathname);
  return (
    <Helmet defer={false}>
      <meta name="robots" content={noindex ? "noindex, nofollow" : "index, follow"} />
    </Helmet>
  );
}