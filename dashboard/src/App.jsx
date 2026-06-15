import { useState, useEffect } from 'react';
import { 
  LineChart, Line, AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  BarChart, Bar
} from 'recharts';
import { Zap, Activity, Battery, TrendingUp, Power, Cpu } from 'lucide-react';
import './index.css';

// Generate mock historical data
const initialData = Array.from({ length: 20 }, (_, i) => ({
  time: new Date(Date.now() - (20 - i) * 5000).toLocaleTimeString(),
  voltage: 230 + (Math.random() * 5 - 2.5),
  current: 4 + (Math.random() * 2),
  power: 900 + (Math.random() * 200),
}));

function App() {
  const [data, setData] = useState(initialData);
  const [currentReadings, setCurrentReadings] = useState({
    voltage: 230.2,
    current: 4.5,
    power: 1035.9,
    powerFactor: 0.95,
    energy: 1250.5,
  });

  // Simulate real-time data updates every 2 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      const now = new Date();
      
      // Add slight random variations
      const newV = 230 + (Math.random() * 4 - 2);
      const newI = 4 + (Math.random() * 1.5 - 0.5);
      const newPF = 0.92 + (Math.random() * 0.06);
      const newP = newV * newI * newPF;
      
      const newReading = {
        voltage: Number(newV.toFixed(1)),
        current: Number(newI.toFixed(2)),
        power: Number(newP.toFixed(1)),
        powerFactor: Number(newPF.toFixed(2)),
        energy: Number((currentReadings.energy + (newP / 3600000)).toFixed(4)), // slightly increment
      };

      setCurrentReadings(newReading);

      setData(prevData => {
        const newData = [...prevData, {
          time: now.toLocaleTimeString(),
          voltage: newReading.voltage,
          current: newReading.current,
          power: newReading.power,
        }];
        // Keep last 20 points
        if (newData.length > 20) newData.shift();
        return newData;
      });

    }, 2000);

    return () => clearInterval(interval);
  }, [currentReadings.energy]);

  return (
    <div className="dashboard-container">
      <header className="header">
        <div className="header-title">
          <Cpu size={32} color="var(--accent-blue)" />
          <h1>Smart Energy Monitor</h1>
        </div>
        <div className="live-indicator">
          <div className="pulse"></div>
          Live Connection
        </div>
      </header>

      <main>
        {/* KPI Cards */}
        <div className="grid-cards">
          <div className="glass-card">
            <div className="card-header">
              <Zap color="var(--accent-orange)" size={20} />
              Voltage (RMS)
            </div>
            <div className="card-value">
              {currentReadings.voltage} <span className="card-unit">V</span>
            </div>
          </div>

          <div className="glass-card">
            <div className="card-header">
              <Activity color="var(--accent-blue)" size={20} />
              Current (RMS)
            </div>
            <div className="card-value">
              {currentReadings.current} <span className="card-unit">A</span>
            </div>
          </div>

          <div className="glass-card">
            <div className="card-header">
              <Power color="var(--accent-red)" size={20} />
              Active Power
            </div>
            <div className="card-value">
              {currentReadings.power} <span className="card-unit">W</span>
            </div>
          </div>

          <div className="glass-card">
            <div className="card-header">
              <TrendingUp color="var(--accent-purple)" size={20} />
              Power Factor
            </div>
            <div className="card-value">
              {currentReadings.powerFactor}
            </div>
          </div>

          <div className="glass-card" style={{ gridColumn: "1 / -1", background: "linear-gradient(135deg, rgba(30, 41, 59, 0.9), rgba(16, 185, 129, 0.15))" }}>
            <div className="card-header">
              <Battery color="var(--accent-green)" size={20} />
              Total Energy Consumption
            </div>
            <div className="card-value" style={{ fontSize: "3rem" }}>
              {currentReadings.energy} <span className="card-unit" style={{ fontSize: "1.5rem" }}>kWh</span>
            </div>
          </div>
        </div>

        {/* Charts */}
        <div className="chart-section">
          <div className="glass-card chart-card">
            <h3 style={{ marginBottom: "1.5rem", color: "var(--text-muted)" }}>Real-Time Power Draw (W)</h3>
            <div style={{ width: "100%", height: "300px" }}>
              <ResponsiveContainer>
                <AreaChart data={data} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                  <defs>
                    <linearGradient id="colorPower" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="var(--accent-red)" stopOpacity={0.4}/>
                      <stop offset="95%" stopColor="var(--accent-red)" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="var(--card-border)" vertical={false} />
                  <XAxis dataKey="time" stroke="var(--text-muted)" tick={{ fontSize: 12 }} />
                  <YAxis stroke="var(--text-muted)" tick={{ fontSize: 12 }} domain={['dataMin - 100', 'dataMax + 100']} />
                  <Tooltip 
                    contentStyle={{ backgroundColor: 'var(--bg-color)', borderColor: 'var(--card-border)', borderRadius: '8px' }}
                    itemStyle={{ color: 'var(--text-main)' }}
                  />
                  <Area type="monotone" dataKey="power" stroke="var(--accent-red)" strokeWidth={3} fillOpacity={1} fill="url(#colorPower)" isAnimationActive={false} />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className="glass-card chart-card">
            <h3 style={{ marginBottom: "1.5rem", color: "var(--text-muted)" }}>Voltage Stability (V)</h3>
            <div style={{ width: "100%", height: "300px" }}>
              <ResponsiveContainer>
                <LineChart data={data} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="var(--card-border)" vertical={false} />
                  <XAxis dataKey="time" stroke="var(--text-muted)" tick={false} />
                  <YAxis stroke="var(--text-muted)" tick={{ fontSize: 12 }} domain={[210, 250]} />
                  <Tooltip 
                    contentStyle={{ backgroundColor: 'var(--bg-color)', borderColor: 'var(--card-border)', borderRadius: '8px' }}
                  />
                  <Line type="monotone" dataKey="voltage" stroke="var(--accent-orange)" strokeWidth={3} dot={false} isAnimationActive={false} />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}

export default App;
