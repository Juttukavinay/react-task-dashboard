import React from "react";
import { Line, Pie, Bar } from "react-chartjs-2";
import { FaTasks, FaUsers, FaChartLine, FaDollarSign } from "react-icons/fa";
import "bootstrap/dist/css/bootstrap.min.css";
import "./Dashboard.css";

const Dashboard = () => {
  // Example chart data
  const lineData = {
    labels: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"],
    datasets: [
      {
        label: "Website Visits",
        data: [120, 190, 300, 250, 400, 350, 500],
        borderColor: "#007bff",
        backgroundColor: "rgba(0,123,255,0.2)",
        tension: 0.4,
      },
    ],
  };

  const pieData = {
    labels: ["Completed", "Pending", "In Progress"],
    datasets: [
      {
        data: [50, 20, 30],
        backgroundColor: ["#28a745", "#ffc107", "#17a2b8"],
      },
    ],
  };

  const barData = {
    labels: ["Task A", "Task B", "Task C", "Task D"],
    datasets: [
      {
        label: "Tasks Completed",
        data: [12, 19, 3, 5],
        backgroundColor: "#17a2b8",
      },
    ],
  };

  return (
    <div className="dashboard-page">
      {/* Top Navbar */}
      <nav className="navbar navbar-expand-lg navbar-dark bg-dark fixed-top">
        <div className="container-fluid">
          <a className="navbar-brand" href="#">
            <FaChartLine className="me-2" />
            Analytics Dashboard
          </a>
          <button className="btn btn-danger ms-auto">Logout</button>
        </div>
      </nav>

      <div className="container-fluid mt-5 pt-3">
        {/* Analytics Cards */}
        <div className="row g-4 mb-4">
          <div className="col-md-3">
            <div className="card analytic-card bg-primary text-white shadow">
              <div className="card-body d-flex align-items-center justify-content-between">
                <div>
                  <h6>Total Visits</h6>
                  <h3>5,432</h3>
                </div>
                <FaChartLine size={40} />
              </div>
            </div>
          </div>
          <div className="col-md-3">
            <div className="card analytic-card bg-success text-white shadow">
              <div className="card-body d-flex align-items-center justify-content-between">
                <div>
                  <h6>New Users</h6>
                  <h3>1,234</h3>
                </div>
                <FaUsers size={40} />
              </div>
            </div>
          </div>
          <div className="col-md-3">
            <div className="card analytic-card bg-warning text-white shadow">
              <div className="card-body d-flex align-items-center justify-content-between">
                <div>
                  <h6>Tasks Completed</h6>
                  <h3>432</h3>
                </div>
                <FaTasks size={40} />
              </div>
            </div>
          </div>
          <div className="col-md-3">
            <div className="card analytic-card bg-danger text-white shadow">
              <div className="card-body d-flex align-items-center justify-content-between">
                <div>
                  <h6>Revenue</h6>
                  <h3>$12,345</h3>
                </div>
                <FaDollarSign size={40} />
              </div>
            </div>
          </div>
        </div>

        {/* Charts Row */}
        <div className="row g-4 mb-4">
          <div className="col-lg-6">
            <div className="card shadow">
              <div className="card-header">Weekly Traffic</div>
              <div className="card-body">
                <Line data={lineData} />
              </div>
            </div>
          </div>
          <div className="col-lg-3">
            <div className="card shadow">
              <div className="card-header">Task Status</div>
              <div className="card-body">
                <Pie data={pieData} />
              </div>
            </div>
          </div>
          <div className="col-lg-3">
            <div className="card shadow">
              <div className="card-header">Tasks Completed</div>
              <div className="card-body">
                <Bar data={barData} />
              </div>
            </div>
          </div>
        </div>

        {/* Recent Activity */}
        <div className="row g-4">
          <div className="col-12">
            <div className="card shadow">
              <div className="card-header">Recent Activity</div>
              <div className="card-body table-responsive">
                <table className="table table-striped">
                  <thead>
                    <tr>
                      <th>Time</th>
                      <th>Activity</th>
                      <th>User</th>
                      <th>Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>10:00 AM</td>
                      <td>Task Completed</td>
                      <td>John</td>
                      <td><span className="badge bg-success">Done</span></td>
                    </tr>
                    <tr>
                      <td>11:30 AM</td>
                      <td>New User Signup</td>
                      <td>Sarah</td>
                      <td><span className="badge bg-primary">Active</span></td>
                    </tr>
                    <tr>
                      <td>1:00 PM</td>
                      <td>Task Pending</td>
                      <td>Mike</td>
                      <td><span className="badge bg-warning">Pending</span></td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
