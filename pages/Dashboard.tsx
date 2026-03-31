import React from 'react';
import { User, Booking } from '../types';
import { StatusBadge } from '../components/UI';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';
import { CURRENCY } from '../constants';

interface DashboardProps {
  user: User;
  bookings: Booking[];
}

export const Dashboard: React.FC<DashboardProps> = ({ user, bookings }) => {
  const isAdmin = user.role === 'ADMIN' || user.role === 'STAFF';
  const userBookings = isAdmin ? bookings : bookings.filter(b => b.userId === user.id);
  
  // Dynamic Calculation of Stats
  const totalRevenue = userBookings.reduce((sum, b) => sum + b.totalAmount, 0);
  const activeBookings = userBookings.filter(b => b.status === 'CONFIRMED' || b.status === 'PENDING').length;
  
  // Dynamic Data for Charts
  // 1. Revenue by Month (Simplified: Grouping by Month based on eventDate)
  const revenueByMonthMap = new Map<string, number>();
  userBookings.forEach(b => {
    const month = new Date(b.eventDate).toLocaleString('default', { month: 'short' });
    const current = revenueByMonthMap.get(month) || 0;
    revenueByMonthMap.set(month, current + b.totalAmount);
  });
  
  const revenueData = Array.from(revenueByMonthMap.entries()).map(([name, value]) => ({ name, value }));
  // Fallback if empty
  if (revenueData.length === 0) {
      revenueData.push({ name: 'Current', value: 0 });
  }

  // 2. Bookings by Category
  const categoryCount = { Venues: 0, Equipment: 0, Services: 0 };
  userBookings.forEach(b => {
      b.items.forEach(item => {
          if (item.category === 'VENUE') categoryCount.Venues++;
          else if (item.category === 'EQUIPMENT' || item.category === 'PACKAGE') categoryCount.Equipment++;
          else categoryCount.Services++;
      });
  });

  const categoryData = [
    { name: 'Venues', value: categoryCount.Venues },
    { name: 'Equipment', value: categoryCount.Equipment },
    { name: 'Services', value: categoryCount.Services },
  ].filter(d => d.value > 0);
  
  if (categoryData.length === 0) categoryData.push({ name: 'None', value: 1 });

  const COLORS = ['#8b5cf6', '#f59e0b', '#10b981'];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <div className="mb-8">
        <h1 className="text-3xl font-display font-bold text-gray-900">
          Hello, {user.name}
        </h1>
        <p className="text-gray-500">Welcome back to your {isAdmin ? 'admin' : 'customer'} dashboard.</p>
      </div>

      {isAdmin && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
          <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
            <div className="text-sm text-gray-500 mb-1">Total Revenue</div>
            <div className="text-2xl font-bold text-gray-900">{CURRENCY} {totalRevenue.toLocaleString()}</div>
          </div>
          <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
            <div className="text-sm text-gray-500 mb-1">Active Bookings</div>
            <div className="text-2xl font-bold text-gray-900">{activeBookings}</div>
          </div>
          <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
            <div className="text-sm text-gray-500 mb-1">Total Bookings</div>
            <div className="text-2xl font-bold text-gray-900">{bookings.length}</div>
          </div>
          <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
            <div className="text-sm text-gray-500 mb-1">Avg. Order Value</div>
            <div className="text-2xl font-bold text-gray-900">{CURRENCY} {bookings.length > 0 ? Math.round(totalRevenue / bookings.length).toLocaleString() : 0}</div>
          </div>
        </div>
      )}

      {/* Charts Section - Visible to Admin or High Value Users (Simplified to Admin only for now) */}
      {isAdmin && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-10">
          <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 h-80">
            <h3 className="font-bold text-gray-800 mb-4">Revenue Overview</h3>
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={revenueData}>
                <XAxis dataKey="name" fontSize={12} stroke="#9ca3af" />
                <YAxis fontSize={12} stroke="#9ca3af" />
                <Tooltip 
                    formatter={(value: number) => [`${CURRENCY} ${value.toLocaleString()}`, 'Revenue']}
                />
                <Bar dataKey="value" fill="#8b5cf6" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
          <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 h-80">
             <h3 className="font-bold text-gray-800 mb-4">Bookings by Category</h3>
             <ResponsiveContainer width="100%" height="100%">
               <PieChart>
                 <Pie data={categoryData} cx="50%" cy="50%" innerRadius={60} outerRadius={80} paddingAngle={5} dataKey="value">
                   {categoryData.map((entry, index) => (
                     <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                   ))}
                 </Pie>
                 <Tooltip />
               </PieChart>
             </ResponsiveContainer>
          </div>
        </div>
      )}

      {/* Bookings Table */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
        <div className="px-6 py-4 border-b border-gray-100 flex justify-between items-center">
          <h3 className="font-bold text-gray-800">{isAdmin ? 'Recent Bookings' : 'My Bookings'}</h3>
          {!isAdmin && <button className="text-primary-600 text-sm font-medium">View All</button>}
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="bg-gray-50 text-gray-500 uppercase">
              <tr>
                <th className="px-6 py-3 font-medium">Order ID</th>
                <th className="px-6 py-3 font-medium">Customer</th>
                <th className="px-6 py-3 font-medium">Event Date</th>
                <th className="px-6 py-3 font-medium">Items</th>
                <th className="px-6 py-3 font-medium">Total</th>
                <th className="px-6 py-3 font-medium">Status</th>
                {isAdmin && <th className="px-6 py-3 font-medium">Action</th>}
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {userBookings.map(booking => (
                <tr key={booking.id} className="hover:bg-gray-50">
                  <td className="px-6 py-4 font-medium text-gray-900">#{booking.id}</td>
                  <td className="px-6 py-4 text-gray-500">{booking.userName}</td>
                  <td className="px-6 py-4 text-gray-500">{booking.eventDate}</td>
                  <td className="px-6 py-4 text-gray-500">{booking.items.length} items</td>
                  <td className="px-6 py-4 font-medium">{CURRENCY} {booking.totalAmount.toLocaleString()}</td>
                  <td className="px-6 py-4"><StatusBadge status={booking.status} /></td>
                  {isAdmin && (
                    <td className="px-6 py-4">
                      <button className="text-primary-600 hover:text-primary-800 font-medium">Manage</button>
                    </td>
                  )}
                </tr>
              ))}
              {userBookings.length === 0 && (
                <tr>
                  <td colSpan={7} className="px-6 py-8 text-center text-gray-400">
                    No bookings found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};