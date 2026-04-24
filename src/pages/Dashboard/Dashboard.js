'use client';

import React, { useEffect, useState } from 'react';
import { HiOutlineClipboardCheck } from 'react-icons/hi'; 
import { FaCheckCircle } from 'react-icons/fa'; 
import { MdCancel } from 'react-icons/md';
import {
  LineChart,
  Line,
  CartesianGrid,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer
} from 'recharts';
import { getDashboardStats } from '../../services/api';


const Dashboard = () => {
  const [stats, setStats] = useState({
    totalOrders: 0,
    deliveredOrders: 0,
    cancelledOrders: 0
  });

  const revenueData = [
    { name: 'Mon', revenue: 8000 },
    { name: 'Tue', revenue: 4200 },
    { name: 'Wed', revenue: 2500 },
    { name: 'Thu', revenue: 5100 },
    { name: 'Fri', revenue: 10500 },
    { name: 'Sat', revenue: 6100 },
    { name: 'Sun', revenue: 3900 },
  ];

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const res = await getDashboardStats();
        const data = res?.data;
        console.log("Dashboard Stats:", data);

        setStats({
          totalOrders: data?.totalOrders || 0,
          deliveredOrders: data?.deliveredOrders || 0,
          cancelledOrders: data?.cancelledOrders || 0,
        });
      } catch (error) {
        console.error("Error fetching dashboard stats:", error);
      }
    };
    fetchStats();
  }, []);

  return (
    <div className="dashboard">
      <div className="dashboard-container">
        <h2>Dashboard</h2>

        {/* Orders Summary */}
        <div className="row orders-summary">
          <div className="stats-card">
            <div className="card-top">
              <div className="icon-container">
                <HiOutlineClipboardCheck />
              </div>
              <h4 className="card-title">Total Orders</h4>
            </div>
            <p className="count">{stats.totalOrders}</p>
          </div>

          <div className="stats-card">
            <div className="card-top">
              <div className="icon-container">
                <FaCheckCircle />
              </div>
              <h4 className="card-title">Delivered Orders</h4>
            </div>
            <p className="count">{stats.deliveredOrders}</p>
          </div>

          <div className="stats-card">
            <div className="card-top">
              <div className="icon-container">
              <MdCancel />
              </div>
              <h4 className="card-title">Cancelled Orders</h4>
            </div>
            <p className="count">{stats.cancelledOrders}</p>
          </div>
        </div>

        
        {/* Revenue Chart */}
        <div className="chart-card">
          <h4>Revenue Overview</h4>
          <ResponsiveContainer width="100%" height={200}>
            <LineChart data={revenueData}>
              <CartesianGrid stroke="#ccc" />
              <XAxis dataKey="name" />
              <YAxis />
              <Tooltip />
              <Line
                type="monotone"
                dataKey="revenue"
                stroke="#2fa1ff"
                strokeWidth={2}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
