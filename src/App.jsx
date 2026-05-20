import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Bell, Users, Activity, AlertCircle, X } from 'lucide-react';
import './App.css';

function App() {
  const [notifications, setNotifications] = useState([]);
  const [isConnected, setIsConnected] = useState(false);
  const [liveUsers, setLiveUsers] = useState(1247);

  // Simulate WebSocket Connection
  useEffect(() => {
    setIsConnected(true);

    // Simulate incoming notifications
    const interval = setInterval(() => {
      const messages = [
        "New project request from Sarah M.",
        "Website deployment completed successfully",
        "Payment received: $850",
        "New client joined: TechNova Solutions",
        "Server load is high - 89%"
      ];

      const randomMsg = messages[Math.floor(Math.random() * messages.length)];

      const newNotification = {
        id: Date.now(),
        message: randomMsg,
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        type: Math.random() > 0.5 ? 'success' : 'info'
      };

      setNotifications(prev => [newNotification, ...prev].slice(0, 8));
    }, 3000);

    // Simulate live users count
    const usersInterval = setInterval(() => {
      setLiveUsers(prev => prev + Math.floor(Math.random() * 5) + 1);
    }, 8000);

    return () => {
      clearInterval(interval);
      clearInterval(usersInterval);
    };
  }, []);

  const removeNotification = (id) => {
    setNotifications(prev => prev.filter(n => n.id !== id));
  };

  return (
    <div className="realtime-dashboard">
      <div className="header">
        <h1>Live Dashboard</h1>
        <div className="status">
          <span className={`connection ${isConnected ? 'connected' : ''}`}>
            ● {isConnected ? 'Connected to WebSocket' : 'Disconnected'}
          </span>
        </div>
      </div>

      <div className="main-grid">
        {/* Live Stats */}
        <div className="stats-panel">
          <div className="stat-card">
            <Users size={32} />
            <h3>{liveUsers.toLocaleString()}</h3>
            <p>Live Users</p>
          </div>
          <div className="stat-card">
            <Activity size={32} />
            <h3>24</h3>
            <p>Active Projects</p>
          </div>
          <div className="stat-card">
            <AlertCircle size={32} />
            <h3>3</h3>
            <p>Alerts</p>
          </div>
        </div>

        {/* Live Notifications Panel */}
        <div className="notifications-panel">
          <div className="panel-header">
            <h2><Bell size={24} /> Live Notifications</h2>
            <span className="badge">{notifications.length}</span>
          </div>

          <div className="notifications-list">
            <AnimatePresence>
              {notifications.length > 0 ? (
                notifications.map((notif) => (
                  <motion.div
                    key={notif.id}
                    initial={{ opacity: 0, x: 50 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: 50 }}
                    className="notification-item"
                  >
                    <div className="notif-content">
                      <p>{notif.message}</p>
                      <small>{notif.time}</small>
                    </div>
                    <button onClick={() => removeNotification(notif.id)} className="close-btn">
                      <X size={18} />
                    </button>
                  </motion.div>
                ))
              ) : (
                <p className="no-notif">Waiting for new notifications...</p>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>

      <div className="info">
        <p><strong>Real-time UI Demo</strong> • Data updates automatically without refreshing the page</p>
      </div>
    </div>
  );
}

export default App;