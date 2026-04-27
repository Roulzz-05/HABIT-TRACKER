import React, { useState, useEffect } from 'react';
import {
  Activity, Award, Bell, CheckCircle2, ChevronRight, CircleDashed,
  Flame, LayoutDashboard, Settings, Target, Trophy, User,
  Zap, Star, PlayCircle
} from 'lucide-react';
import {
  AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer
} from 'recharts';
import './index.css';

const navItems = [
  { id: 'home', icon: LayoutDashboard, label: 'Home' },
  { id: 'habits', icon: Target, label: 'Habits' },
  { id: 'progress', icon: Activity, label: 'Progress' },
  { id: 'rewards', icon: Trophy, label: 'Rewards' },
  { id: 'settings', icon: Settings, label: 'Settings' }
];

const mockActivityData = [
  { name: 'Mon', active: 30 },
  { name: 'Tue', active: 40 },
  { name: 'Wed', active: 35 },
  { name: 'Thu', active: 50 },
  { name: 'Fri', active: 45 },
  { name: 'Sat', active: 60 },
  { name: 'Sun', active: 70 },
];

const initialHabits = [
  { id: 1, title: 'Morning Workout', category: 'Health', time: '07:00 AM', done: true, icon: Zap },
  { id: 2, title: 'Read 20 pages', category: 'Learning', time: '10:00 AM', done: true, icon: Star },
  { id: 3, title: 'Drink 2L Water', category: 'Health', time: 'All Day', done: false, icon: Activity },
  { id: 4, title: 'Deep Work Session', category: 'Productivity', time: '02:00 PM', done: false, icon: Target },
];

const Navbar = ({ activeTab, setActiveTab }) => (
  <nav style={{ padding: '20px 40px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
    <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
      <div style={{ background: 'var(--accent-gradient)', padding: '8px', borderRadius: '12px' }}>
        <Zap size={24} color="#fff" />
      </div>
      <h1 style={{ fontSize: '24px', fontWeight: '700', letterSpacing: '-0.5px' }}>
        <span style={{ color: 'var(--text-main)' }}>Habit</span>
        <span style={{ color: 'var(--accent-cyan)' }}>Forge</span>
      </h1>
    </div>

    <div style={{ display: 'flex', gap: '32px', alignItems: 'center' }}>
      {navItems.map((item, idx) => {
        const Icon = item.icon;
        const isActive = activeTab === item.id;
        return (
          <div key={idx} onClick={() => setActiveTab(item.id)} style={{
            display: 'flex', alignItems: 'center', gap: '8px',
            color: isActive ? 'var(--accent-cyan)' : 'var(--text-muted)',
            cursor: 'pointer', transition: 'var(--transition)',
            fontWeight: isActive ? '600' : '400'
          }}>
            <Icon size={18} />
            <span>{item.label}</span>
          </div>
        )
      })}
    </div>

    <div style={{ display: 'flex', alignItems: 'center', gap: '24px' }}>
      <div style={{ position: 'relative', cursor: 'pointer' }}>
        <Bell size={20} color="var(--text-muted)" />
        <span style={{ position: 'absolute', top: '-4px', right: '-4px', background: 'var(--accent-pink)', width: '10px', height: '10px', borderRadius: '50%' }}></span>
      </div>
      <div style={{ display: 'flex', alignItems: 'center', gap: '12px', cursor: 'pointer' }}>
        <div style={{ textAlign: 'right' }}>
          <div style={{ fontSize: '14px', fontWeight: '600' }}>Alex Carter</div>
          <div style={{ fontSize: '12px', color: 'var(--accent-purple)', fontWeight: '600' }}>Lvl 12 Ranger</div>
        </div>
        <div style={{ width: '40px', height: '40px', borderRadius: '50%', background: 'rgba(255,255,255,0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center', overflow: 'hidden' }}>
          <img src="https://api.dicebear.com/7.x/avataaars/svg?seed=Alex" alt="Avatar" style={{ width: '100%', height: '100%' }} />
        </div>
      </div>
    </div>
  </nav>
);

const StatCard = ({ title, value, subtitle, icon: Icon, color, delay }) => (
  <div className="glass-card glow-border animate-fade-in" style={{ animationDelay: `${delay}ms` }}>
    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
      <div>
        <div style={{ color: 'var(--text-muted)', fontSize: '14px', marginBottom: '8px' }}>{title}</div>
        <div style={{ fontSize: '32px', fontWeight: '700', marginBottom: '4px' }}>{value}</div>
        <div style={{ fontSize: '12px', color: color }}>{subtitle}</div>
      </div>
      <div style={{ padding: '12px', borderRadius: '16px', background: `rgba(255,255,255,0.03)`, color: color }}>
        <Icon size={24} />
      </div>
    </div>
  </div>
);

function App() {
  const [habits, setHabits] = useState(initialHabits);
  const [activeTab, setActiveTab] = useState('home');
  const [isDarkMode, setIsDarkMode] = useState(true);
  const [notifications, setNotifications] = useState(true);
  const [isAddingHabit, setIsAddingHabit] = useState(false);
  const [newHabitTitle, setNewHabitTitle] = useState('');
  const [newHabitTime, setNewHabitTime] = useState('');
  const [xpPopups, setXpPopups] = useState([]);
  const [bonusXP, setBonusXP] = useState(0);
  const [spentXP, setSpentXP] = useState(0);
  const [lastClaimed, setLastClaimed] = useState(null);

  const isRewardAvailable = !lastClaimed || (Date.now() - lastClaimed) > 24 * 60 * 60 * 1000;

  useEffect(() => {
    document.body.classList.toggle('light-mode', !isDarkMode);
  }, [isDarkMode]);

  const triggerPopup = (x, y, amount) => {
    const id = Date.now() + Math.random();
    setXpPopups(prev => [...prev, { id, x, y, amount }]);
    setTimeout(() => {
      setXpPopups(prev => prev.filter(p => p.id !== id));
    }, 1000);
  };

  const toggleHabit = (id, e) => {
    const habit = habits.find(h => h.id === id);
    if (!habit.done && e) {
      triggerPopup(e.clientX, e.clientY, 50);
    }
    setHabits(habits.map(h => h.id === id ? { ...h, done: !h.done } : h));
  };

  const formatTime = (time24) => {
    if (!time24) return 'Anytime';
    const [h, m] = time24.split(':');
    if (!h || !m) return 'Anytime';
    const hours = parseInt(h, 10);
    const suffix = hours >= 12 ? 'PM' : 'AM';
    const hours12 = ((hours + 11) % 12 + 1).toString().padStart(2, '0');
    return `${hours12}:${m} ${suffix}`;
  };

  const handleAddHabit = () => {
    if (newHabitTitle.trim()) {
      setHabits([...habits, { 
        id: Date.now(), 
        title: newHabitTitle, 
        category: 'Custom Quest', 
        time: formatTime(newHabitTime), 
        done: false, 
        icon: Target 
      }]);
      setNewHabitTitle('');
      setNewHabitTime('');
      setIsAddingHabit(false);
    }
  };

  const completedHabitsCount = habits.filter(h => h.done).length;
  const totalHabitsCount = habits.length;
  const consistencyPercentage = totalHabitsCount === 0 ? 0 : Math.round((completedHabitsCount / totalHabitsCount) * 100);
  const lifetimeXP = 1200 + (completedHabitsCount * 50) + bonusXP;
  const balanceXP = lifetimeXP - spentXP;
  const currentStreak = 7 + (completedHabitsCount === totalHabitsCount && totalHabitsCount > 0 ? 1 : 0);
  const currentLevel = Math.floor(lifetimeXP / 1500) + 12;
  const xpProgress = lifetimeXP % 1500;
  const xpToNextLevel = 1500 - xpProgress;
  const dashOffset = 339.292 * (1 - (xpProgress / 1500));
  
  const formatNumber = (num) => num.toString().padStart(2, '0');

  const renderContent = () => {
    switch (activeTab) {
      case 'home':
        return (
          <div className="content-area">
            {/* Stats Row */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '24px' }}>
              <StatCard title="Completed Habits" value={formatNumber(completedHabitsCount)} subtitle={`Out of ${totalHabitsCount} daily quests`} icon={CheckCircle2} color="var(--accent-cyan)" delay={0} />
              <StatCard title="Current Streak" value={`${formatNumber(currentStreak)} Days`} subtitle="Personal Best: 14" icon={Flame} color="#ff7b00" delay={100} />
              <StatCard title="Total XP" value={balanceXP.toLocaleString()} subtitle={`Next level at ${(currentLevel - 11) * 1500}`} icon={Zap} color="var(--accent-purple)" delay={200} />
              <StatCard title="Consistency" value={`${consistencyPercentage}%`} subtitle="Based on today's quests" icon={Award} color="var(--accent-pink)" delay={300} />
            </div>

            <div className="dashboard-grid">
              {/* Habits List */}
              <div className="glass-card animate-fade-in" style={{ animationDelay: '400ms', display: 'flex', flexDirection: 'column' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' }}>
                  <h2 style={{ fontSize: '20px', fontWeight: '600' }}>Daily Quests</h2>
                  <button className="btn" style={{ padding: '6px 12px', fontSize: '12px' }} onClick={() => setActiveTab('habits')}>View All</button>
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '16px', flex: 1 }}>
                  {habits.map((habit) => {
                    const Icon = habit.icon;
                    return (
                      <div key={habit.id} style={{
                        display: 'flex', alignItems: 'center', padding: '16px',
                        background: 'rgba(255,255,255,0.02)', borderRadius: '16px',
                        border: '1px solid rgba(255,255,255,0.03)',
                        transition: 'var(--transition)',
                        opacity: habit.done ? 0.6 : 1
                      }}>
                        <div style={{
                          width: '48px', height: '48px', borderRadius: '12px',
                          background: habit.done ? 'rgba(0, 240, 255, 0.1)' : 'rgba(255,255,255,0.05)',
                          display: 'flex', alignItems: 'center', justifyContent: 'center',
                          color: habit.done ? 'var(--accent-cyan)' : '#fff',
                          marginRight: '16px'
                        }}>
                          <Icon size={24} />
                        </div>
                        <div style={{ flex: 1 }}>
                          <div style={{ fontWeight: '600', fontSize: '16px', textDecoration: habit.done ? 'line-through' : 'none', color: habit.done ? 'var(--text-muted)' : 'var(--text-main)' }}>
                            {habit.title}
                          </div>
                          <div style={{ fontSize: '12px', color: 'var(--text-muted)', marginTop: '4px' }}>
                            {habit.time} • {habit.category}
                          </div>
                        </div>
                        <button
                          onClick={(e) => toggleHabit(habit.id, e)}
                          style={{
                            width: '32px', height: '32px', borderRadius: '50%',
                            border: habit.done ? 'none' : '2px solid rgba(255,255,255,0.2)',
                            background: habit.done ? 'var(--accent-cyan)' : 'transparent',
                            display: 'flex', alignItems: 'center', justifyContent: 'center',
                            cursor: 'pointer', transition: 'var(--transition)',
                            boxShadow: habit.done ? '0 0 15px rgba(0, 240, 255, 0.4)' : 'none'
                          }}
                        >
                          {habit.done && <CheckCircle2 size={20} color="#000" />}
                        </button>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Activity Graph */}
              <div className="glass-card animate-fade-in" style={{ animationDelay: '500ms', display: 'flex', flexDirection: 'column' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' }}>
                  <h2 style={{ fontSize: '20px', fontWeight: '600' }}>Activity Resonance</h2>
                  <div style={{ display: 'flex', gap: '8px' }}>
                    <span style={{ fontSize: '12px', color: 'var(--text-muted)', padding: '4px 12px', background: 'rgba(255,255,255,0.05)', borderRadius: '20px' }}>Weekly</span>
                  </div>
                </div>
                <div style={{ flex: 1, minHeight: '250px' }}>
                  <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={mockActivityData}>
                      <defs>
                        <linearGradient id="colorActivity" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="5%" stopColor="var(--accent-purple)" stopOpacity={0.5} />
                          <stop offset="95%" stopColor="var(--accent-purple)" stopOpacity={0} />
                        </linearGradient>
                      </defs>
                      <XAxis dataKey="name" stroke="var(--text-muted)" fontSize={12} tickLine={false} axisLine={false} />
                      <Tooltip
                        contentStyle={{ background: 'var(--bg-color)', border: '1px solid var(--glass-border)', borderRadius: '8px' }}
                        itemStyle={{ color: 'var(--text-main)' }}
                      />
                      <Area type="monotone" dataKey="active" stroke="var(--accent-purple)" strokeWidth={3} fillOpacity={1} fill="url(#colorActivity)" />
                    </AreaChart>
                  </ResponsiveContainer>
                </div>
              </div>
            </div>

            {/* Progress Section */}
            <div className="glass-card animate-fade-in" style={{ animationDelay: '600ms' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '16px' }}>
                <h3 style={{ fontSize: '16px', fontWeight: '600' }}>Daily Master Goal: Complete All Quests</h3>
                <span style={{ color: 'var(--accent-cyan)', fontWeight: '600' }}>{consistencyPercentage}%</span>
              </div>
              <div style={{ width: '100%', height: '12px', background: 'rgba(255,255,255,0.05)', borderRadius: '10px', overflow: 'hidden' }}>
                <div style={{ width: `${consistencyPercentage}%`, height: '100%', background: 'var(--accent-gradient)', borderRadius: '10px', boxShadow: '0 0 10px rgba(0, 240, 255, 0.5)', transition: 'width 0.5s ease-out' }}></div>
              </div>
            </div>
          </div>
        );
      case 'habits':
        return (
          <div className="content-area glass-card animate-fade-in" style={{ display: 'flex', flexDirection: 'column' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' }}>
              <h2 style={{ fontSize: '24px', fontWeight: '600' }}>All Habits</h2>
              <button className="btn btn-primary" onClick={() => setIsAddingHabit(!isAddingHabit)}>
                {isAddingHabit ? 'Cancel' : '+ New Habit'}
              </button>
            </div>

            {isAddingHabit && (
              <div className="animate-fade-in" style={{ display: 'flex', gap: '12px', marginBottom: '24px', background: 'rgba(255,255,255,0.02)', padding: '16px', borderRadius: '16px', border: '1px solid var(--glass-border)', alignItems: 'center' }}>
                <input 
                  type="text" 
                  value={newHabitTitle}
                  onChange={(e) => setNewHabitTitle(e.target.value)}
                  placeholder="Enter quest title..."
                  style={{ flex: 1, background: 'transparent', border: 'none', color: 'var(--text-main)', outline: 'none', fontSize: '16px' }}
                  onKeyPress={(e) => e.key === 'Enter' && handleAddHabit()}
                  autoFocus
                />
                <div style={{ width: '1px', height: '24px', background: 'var(--glass-border)' }}></div>
                <input 
                  type="time" 
                  value={newHabitTime}
                  onChange={(e) => setNewHabitTime(e.target.value)}
                  style={{ background: 'transparent', border: 'none', color: 'var(--text-main)', outline: 'none', fontSize: '14px', cursor: 'pointer', padding: '4px 8px', borderRadius: '8px' }}
                />
                <button className="btn btn-primary" onClick={handleAddHabit}>Add Quest</button>
              </div>
            )}

            <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
              {habits.map((habit) => {
                const Icon = habit.icon;
                return (
                  <div key={habit.id} style={{
                    display: 'flex', alignItems: 'center', padding: '16px',
                    background: 'rgba(255,255,255,0.02)', borderRadius: '16px',
                    border: '1px solid rgba(255,255,255,0.03)',
                    transition: 'var(--transition)',
                    opacity: habit.done ? 0.6 : 1
                  }}>
                    <div style={{
                      width: '48px', height: '48px', borderRadius: '12px',
                      background: habit.done ? 'rgba(0, 240, 255, 0.1)' : 'rgba(255,255,255,0.05)',
                      display: 'flex', alignItems: 'center', justifyContent: 'center',
                      color: habit.done ? 'var(--accent-cyan)' : '#fff',
                      marginRight: '16px'
                    }}>
                      <Icon size={24} />
                    </div>
                    <div style={{ flex: 1 }}>
                      <div style={{ fontWeight: '600', fontSize: '16px', textDecoration: habit.done ? 'line-through' : 'none', color: habit.done ? 'var(--text-muted)' : 'var(--text-main)' }}>
                        {habit.title}
                      </div>
                      <div style={{ fontSize: '12px', color: 'var(--text-muted)', marginTop: '4px' }}>
                        {habit.time} • {habit.category}
                      </div>
                    </div>
                    <button
                      onClick={(e) => toggleHabit(habit.id, e)}
                      style={{
                        width: '32px', height: '32px', borderRadius: '50%',
                        border: habit.done ? 'none' : '2px solid rgba(255,255,255,0.2)',
                        background: habit.done ? 'var(--accent-cyan)' : 'transparent',
                        display: 'flex', alignItems: 'center', justifyContent: 'center',
                        cursor: 'pointer', transition: 'var(--transition)',
                        boxShadow: habit.done ? '0 0 15px rgba(0, 240, 255, 0.4)' : 'none'
                      }}
                    >
                      {habit.done && <CheckCircle2 size={20} color="#000" />}
                    </button>
                  </div>
                );
              })}
            </div>
          </div>
        );
      case 'progress':
        return (
          <div className="content-area">
            <div className="glass-card animate-fade-in">
              <h2 style={{ fontSize: '24px', fontWeight: '600', marginBottom: '24px' }}>Progress Analytics</h2>
              <div style={{ height: '400px', marginTop: '24px' }}>
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={mockActivityData}>
                    <defs>
                      <linearGradient id="colorActivityLarge" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="var(--accent-purple)" stopOpacity={0.6} />
                        <stop offset="95%" stopColor="var(--accent-purple)" stopOpacity={0} />
                      </linearGradient>
                    </defs>
                    <XAxis dataKey="name" stroke="var(--text-muted)" fontSize={12} tickLine={false} axisLine={false} />
                    <YAxis stroke="var(--text-muted)" fontSize={12} tickLine={false} axisLine={false} />
                    <Tooltip contentStyle={{ background: 'var(--bg-color)', border: '1px solid var(--glass-border)', borderRadius: '8px' }} itemStyle={{ color: 'var(--text-main)' }} />
                    <Area type="monotone" dataKey="active" stroke="var(--accent-purple)" strokeWidth={4} fillOpacity={1} fill="url(#colorActivityLarge)" />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </div>
          </div>
        );
      case 'rewards':
        return (
          <div className="content-area glass-card animate-fade-in" style={{ display: 'flex', flexDirection: 'column', gap: '32px' }}>
            <div>
              <h2 style={{ fontSize: '24px', fontWeight: '600', marginBottom: '24px' }}>Rewards & Badges</h2>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '16px' }}>
                <div style={{ background: 'rgba(255,255,255,0.03)', padding: '24px', borderRadius: '16px', textAlign: 'center', border: '1px solid rgba(255,255,255,0.05)' }}>
                  <div style={{ width: '64px', height: '64px', margin: '0 auto 16px', borderRadius: '50%', background: 'rgba(255, 0, 127, 0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    <Flame size={32} color="var(--accent-pink)" />
                  </div>
                  <h3 style={{ fontWeight: '600', fontSize: '18px' }}>7 Day Streak</h3>
                  <p style={{ fontSize: '13px', color: 'var(--text-muted)', marginTop: '8px' }}>Completed all daily habits for 7 consecutive days.</p>
                </div>
                <div style={{ background: 'rgba(255,255,255,0.03)', padding: '24px', borderRadius: '16px', textAlign: 'center', border: '1px solid rgba(255,255,255,0.05)' }}>
                  <div style={{ width: '64px', height: '64px', margin: '0 auto 16px', borderRadius: '50%', background: 'rgba(0, 240, 255, 0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    <Zap size={32} color="var(--accent-cyan)" />
                  </div>
                  <h3 style={{ fontWeight: '600', fontSize: '18px' }}>Early Bird</h3>
                  <p style={{ fontSize: '13px', color: 'var(--text-muted)', marginTop: '8px' }}>Finished a habit before 6 AM.</p>
                </div>
                <div style={{ background: 'rgba(255,255,255,0.03)', padding: '24px', borderRadius: '16px', textAlign: 'center', border: '1px solid rgba(255,255,255,0.05)', opacity: 0.5 }}>
                  <div style={{ width: '64px', height: '64px', margin: '0 auto 16px', borderRadius: '50%', background: 'rgba(255, 255, 255, 0.05)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    <Trophy size={32} color="var(--text-muted)" />
                  </div>
                  <h3 style={{ fontWeight: '600', fontSize: '18px' }}>Mastery</h3>
                  <p style={{ fontSize: '13px', color: 'var(--text-muted)', marginTop: '8px' }}>Reach Level 20.</p>
                </div>
              </div>
            </div>

            <div>
              <h2 style={{ fontSize: '24px', fontWeight: '600', marginBottom: '24px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span>Exclusive Coupons</span>
                <span style={{ fontSize: '16px', color: 'var(--accent-cyan)' }}>Your Balance: {balanceXP.toLocaleString()} XP</span>
              </h2>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr', gap: '16px' }}>
                
                <div style={{ background: 'rgba(255,255,255,0.02)', padding: '20px', borderRadius: '16px', border: '1px solid var(--glass-border)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <div>
                    <h3 style={{ fontWeight: '600', fontSize: '18px', color: 'var(--text-main)' }}>50% Off Udemy Courses</h3>
                    <p style={{ fontSize: '13px', color: 'var(--text-muted)', marginTop: '4px' }}>Unlock any top-rated web development course.</p>
                    <div style={{ marginTop: '12px', fontSize: '14px', color: 'var(--accent-cyan)', fontWeight: 'bold' }}>Cost: 5,000 XP</div>
                  </div>
                  <button className="btn btn-primary" onClick={(e) => { triggerPopup(e.clientX, e.clientY, -5000); setSpentXP(prev => prev + 5000); }}>Redeem</button>
                </div>

                <div style={{ background: 'rgba(255,255,255,0.02)', padding: '20px', borderRadius: '16px', border: '1px solid var(--glass-border)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <div>
                    <h3 style={{ fontWeight: '600', fontSize: '18px', color: 'var(--text-main)' }}>1 Month Spotify Premium</h3>
                    <p style={{ fontSize: '13px', color: 'var(--text-muted)', marginTop: '4px' }}>Ad-free music while you complete your quests.</p>
                    <div style={{ marginTop: '12px', fontSize: '14px', color: 'var(--accent-cyan)', fontWeight: 'bold' }}>Cost: 10,000 XP</div>
                  </div>
                  <button className="btn btn-primary" onClick={(e) => { triggerPopup(e.clientX, e.clientY, -10000); setSpentXP(prev => prev + 10000); }}>Redeem</button>
                </div>

                <div style={{ background: 'rgba(255,255,255,0.02)', padding: '20px', borderRadius: '16px', border: '1px solid var(--glass-border)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <div>
                    <h3 style={{ fontWeight: '600', fontSize: '18px', color: 'var(--text-main)' }}>$20 Amazon Gift Card</h3>
                    <p style={{ fontSize: '13px', color: 'var(--text-muted)', marginTop: '4px' }}>Buy anything on Amazon with your earned XP.</p>
                    <div style={{ marginTop: '12px', fontSize: '14px', color: 'var(--accent-cyan)', fontWeight: 'bold' }}>Cost: 25,000 XP</div>
                  </div>
                  <button className="btn" style={{ opacity: 0.5, cursor: 'not-allowed' }}>Locked</button>
                </div>

                <div style={{ background: 'rgba(255,255,255,0.02)', padding: '20px', borderRadius: '16px', border: '1px solid var(--glass-border)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <div>
                    <h3 style={{ fontWeight: '600', fontSize: '18px', color: 'var(--text-main)' }}>20% Off Decathlon Gear</h3>
                    <p style={{ fontSize: '13px', color: 'var(--text-muted)', marginTop: '4px' }}>Get ready for your outdoor adventures with discounted sports gear.</p>
                    <div style={{ marginTop: '12px', fontSize: '14px', color: 'var(--accent-cyan)', fontWeight: 'bold' }}>Cost: 8,000 XP</div>
                  </div>
                  <button className="btn btn-primary" onClick={(e) => { triggerPopup(e.clientX, e.clientY, -8000); setSpentXP(prev => prev + 8000); }}>Redeem</button>
                </div>

              </div>
            </div>
          </div>
        );
      case 'settings':
        return (
          <div className="content-area glass-card animate-fade-in">
            <h2 style={{ fontSize: '24px', fontWeight: '600', marginBottom: '24px' }}>Settings</h2>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '20px', maxWidth: '600px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '16px', background: 'rgba(255,255,255,0.02)', borderRadius: '12px', border: '1px solid var(--glass-border)' }}>
                <div>
                  <h3 style={{ fontWeight: '600' }}>Dark Mode</h3>
                  <p style={{ fontSize: '13px', color: 'var(--text-muted)', marginTop: '4px' }}>Toggle application theme</p>
                </div>
                <div 
                  onClick={() => setIsDarkMode(!isDarkMode)}
                  style={{ width: '44px', height: '24px', background: isDarkMode ? 'var(--accent-cyan)' : 'rgba(0,0,0,0.2)', borderRadius: '12px', position: 'relative', cursor: 'pointer', transition: 'var(--transition)' }}>
                  <div style={{ position: 'absolute', right: isDarkMode ? '2px' : '22px', top: '2px', width: '20px', height: '20px', background: '#fff', borderRadius: '50%', transition: 'var(--transition)' }}></div>
                </div>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '16px', background: 'rgba(255,255,255,0.02)', borderRadius: '12px', border: '1px solid var(--glass-border)' }}>
                <div>
                  <h3 style={{ fontWeight: '600' }}>Notifications</h3>
                  <p style={{ fontSize: '13px', color: 'var(--text-muted)', marginTop: '4px' }}>Daily reminders and updates</p>
                </div>
                <div 
                  onClick={() => setNotifications(!notifications)}
                  style={{ width: '44px', height: '24px', background: notifications ? 'var(--accent-cyan)' : 'rgba(0,0,0,0.2)', borderRadius: '12px', position: 'relative', cursor: 'pointer', transition: 'var(--transition)' }}>
                  <div style={{ position: 'absolute', right: notifications ? '2px' : '22px', top: '2px', width: '20px', height: '20px', background: '#fff', borderRadius: '50%', transition: 'var(--transition)' }}></div>
                </div>
              </div>
            </div>
          </div>
        );
      default:
        return null;
    }
  };

  return (
    <div className="app-container">
      <Navbar activeTab={activeTab} setActiveTab={setActiveTab} />

      <main className="main-layout">
        {renderContent()}

        {/* Right Sidebar */}
        <aside className="right-sidebar">
          {/* Level Progress */}
          <div className="glass-card glow-border animate-fade-in" style={{ animationDelay: '700ms', textAlign: 'center' }}>
            <div style={{ position: 'relative', width: '120px', height: '120px', margin: '0 auto 20px' }}>
              <svg width="120" height="120" viewBox="0 0 120 120" style={{ transform: 'rotate(-90deg)' }}>
                <circle cx="60" cy="60" r="54" fill="none" stroke="rgba(255,255,255,0.05)" strokeWidth="8" />
                <circle cx="60" cy="60" r="54" fill="none" stroke="var(--accent-cyan)" strokeWidth="8"
                  strokeDasharray="339.292" strokeDashoffset={dashOffset} style={{ transition: 'stroke-dashoffset 1s ease' }} strokeLinecap="round" />
              </svg>
              <div style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}>
                <span style={{ fontSize: '28px', fontWeight: '700', color: 'var(--accent-cyan)' }}>{currentLevel}</span>
                <span style={{ fontSize: '10px', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '1px' }}>Level</span>
              </div>
            </div>
            <h3 style={{ fontSize: '18px', fontWeight: '600', marginBottom: '8px' }}>Ranger Rank</h3>
            <p style={{ fontSize: '13px', color: 'var(--text-muted)', marginBottom: '16px' }}>{xpToNextLevel} XP to next rank</p>
            <button 
              className="btn btn-primary" 
              onClick={(e) => { 
                if (!isRewardAvailable) return;
                triggerPopup(e.clientX, e.clientY, 100); 
                setBonusXP(prev => prev + 100); 
                setLastClaimed(Date.now());
              }} 
              style={{ width: '100%', justifyContent: 'center', opacity: isRewardAvailable ? 1 : 0.5, cursor: isRewardAvailable ? 'pointer' : 'not-allowed' }}
              disabled={!isRewardAvailable}
            >
              {isRewardAvailable ? 'Claim Daily Reward' : 'Reward Claimed'}
            </button>
          </div>

          {/* Achievements */}
          <div className="glass-card animate-fade-in" style={{ animationDelay: '800ms' }}>
            <h3 style={{ fontSize: '16px', fontWeight: '600', marginBottom: '16px', display: 'flex', alignItems: 'center', gap: '8px' }}>
              <Trophy size={18} color="var(--accent-pink)" />
              Recent Badges
            </h3>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
              <div style={{ background: 'rgba(255,255,255,0.03)', padding: '16px', borderRadius: '16px', textAlign: 'center', border: '1px solid rgba(255,255,255,0.05)' }}>
                <div style={{ width: '40px', height: '40px', margin: '0 auto 8px', borderRadius: '50%', background: 'rgba(255, 0, 127, 0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <Flame size={20} color="var(--accent-pink)" />
                </div>
                <div style={{ fontSize: '12px', fontWeight: '600' }}>7 Day Streak</div>
              </div>
              <div style={{ background: 'rgba(255,255,255,0.03)', padding: '16px', borderRadius: '16px', textAlign: 'center', border: '1px solid rgba(255,255,255,0.05)' }}>
                <div style={{ width: '40px', height: '40px', margin: '0 auto 8px', borderRadius: '50%', background: 'rgba(0, 240, 255, 0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <Zap size={20} color="var(--accent-cyan)" />
                </div>
                <div style={{ fontSize: '12px', fontWeight: '600' }}>Early Bird</div>
              </div>
            </div>
          </div>

          {/* Messages */}
          <div className="glass-card animate-fade-in" style={{ animationDelay: '900ms', flex: 1 }}>
            <h3 style={{ fontSize: '16px', fontWeight: '600', marginBottom: '16px' }}>Guild Updates</h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
              <div style={{ display: 'flex', gap: '12px' }}>
                <img src="https://api.dicebear.com/7.x/avataaars/svg?seed=Sam" alt="Avatar" style={{ width: '32px', height: '32px', borderRadius: '50%', background: 'rgba(255,255,255,0.1)' }} />
                <div>
                  <div style={{ fontSize: '13px', fontWeight: '600' }}>Sam unlocked "Iron Will"</div>
                  <div style={{ fontSize: '11px', color: 'var(--text-muted)' }}>2 hours ago</div>
                </div>
              </div>
              <div style={{ display: 'flex', gap: '12px' }}>
                <img src="https://api.dicebear.com/7.x/avataaars/svg?seed=Emma" alt="Avatar" style={{ width: '32px', height: '32px', borderRadius: '50%', background: 'rgba(255,255,255,0.1)' }} />
                <div>
                  <div style={{ fontSize: '13px', fontWeight: '600' }}>Emma reached Level 10!</div>
                  <div style={{ fontSize: '11px', color: 'var(--text-muted)' }}>5 hours ago</div>
                </div>
              </div>
            </div>
          </div>
        </aside>
      </main>

      {xpPopups.map(popup => (
        <div key={popup.id} style={{
          position: 'fixed',
          left: popup.x - 30,
          top: popup.y - 30,
          color: 'var(--accent-cyan)',
          fontWeight: '900',
          fontSize: '24px',
          pointerEvents: 'none',
          zIndex: 9999,
          animation: 'floatUp 1s cubic-bezier(0.25, 0.8, 0.25, 1) forwards',
          textShadow: '0 0 15px var(--accent-cyan)'
        }}>
          +{popup.amount} XP!
        </div>
      ))}
    </div>
  );
}

export default App;
