import { useEffect } from "react";

function AnalyticsTracker({ page }) {
  useEffect(() => {
    console.log("User visited:", page);

    const logs = JSON.parse(localStorage.getItem("analytics")) || [];
    logs.push({ page, time: new Date().toISOString() });

    localStorage.setItem("analytics", JSON.stringify(logs));
  }, [page]);

  return null;
}

export default AnalyticsTracker;