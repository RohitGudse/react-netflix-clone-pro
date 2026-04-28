import { Suspense } from "react";

function LazyWrapper({ children }) {
  return <Suspense fallback={<h2>Loading...</h2>}>{children}</Suspense>;
}
export default LazyWrapper;