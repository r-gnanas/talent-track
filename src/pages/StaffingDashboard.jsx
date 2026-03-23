import React from "react";
import { FaChartBar, FaCircleNotch, FaHeartbeat, FaSpinner, FaThumbsDown, FaThumbsUp, FaUserPlus, FaUsers } from "react-icons/fa";
import "../styles/dashboard.css";
import { useEffect, useState } from "react";
import { getStatusCount } from "../services/TalentService";

export default function StaffingDashboard() {
  const [counts, setCounts] = useState({ selected: 0, "in progress": 0, rejected: 0 });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchCounts = async () => {
      try {
        const data = await getStatusCount();
        setCounts(data);
      } catch {
        // counts stay at 0 on error
      } finally {
        setLoading(false);
      }
    };
    fetchCounts();
  }, []);

  return (
    <div className="dashboard-grid">
      <div className="dashboard-card dashboard-card-selected">
        <div className="dashboard-icon-wrapper">
          <FaThumbsUp />
        </div>
        <div>
          <h2 className="dashboard-value">{loading ? "..." : counts.selected}</h2>
          <p className="dashboard-label">Selected</p>
        </div>
        <div className="dashboard-more-info">More info →</div>
      </div>

      <div className="dashboard-card dashboard-card-progress">
        <div className="dashboard-icon-wrapper">
          <FaSpinner className="spin-animation" />
        </div>
        <div>
          <h2 className="dashboard-value">{loading ? "..." : counts["inprogress"]}</h2>
          <p className="dashboard-label">In Progress</p>
        </div>
        <div className="dashboard-more-info">More info →</div>
      </div>

      <div className="dashboard-card dashboard-card-rejected">
        <div className="dashboard-icon-wrapper">
          <FaThumbsDown />
        </div>
        <div>
          <h2 className="dashboard-value">{loading ? "..." : counts.rejected}</h2>
          <p className="dashboard-label">Rejected</p>
        </div>
        <div className="dashboard-more-info">More info →</div>
      </div>
    </div>
  );
}