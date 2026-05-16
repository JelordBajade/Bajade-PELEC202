import React, { useState, useEffect } from 'react';
import './App.css';
function App() {
  const [users, setUsers] = useState([]);
  const [selectedUser, setSelectedUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  useEffect(() => {
    const loadDashboardData = async () => {
      try {
        setLoading(true);
        setError(false);
        const res = await fetch('https://jsonplaceholder.typicode.com/users');
        if (!res.ok) throw new Error();
        
        const data = await res.json();
        const topFive = data.slice(0, 5);
        
        setUsers(topFive);
        setSelectedUser(topFive[0]);
      } catch {
        setError(true);
      } finally {
        setLoading(false);
      }
    };
    loadDashboardData();
  }, []);
  if (loading) return <div className="screen-status">Loading users...</div>;
  if (error) return <div className="screen-status fault">Failed to fetch users.</div>;
  return (
    <div className="dashboard">
      <div className="sidebar">
        <h2>Members</h2>
        {users.map(u => (
          <button 
            key={u.id} 
            className={`member-btn ${selectedUser?.id === u.id ? 'active' : ''}`}
            onClick={() => setSelectedUser(u)}
          >
            {u.name}
          </button>
        ))}
      </div>

      <div className="main-display">
        {selectedUser && (
          <div className="profile-panel">
            <h1>{selectedUser.name}</h1>
            <div className="data-row">
              <span className="label">Email Contact</span>
              <span className="value">{selectedUser.email}</span>
            </div>
            <div className="data-row">
              <span className="label">Organization</span>
              <span className="value">{selectedUser.company.name}</span>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default App;