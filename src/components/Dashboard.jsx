import React from 'react';
import { MapPin, Globe, CalendarDays } from 'lucide-react';

const Dashboard = ({ places, filter, setFilter }) => {
  const visitedCount = places.filter(p => p.status === 'visited').length;
  const plannedCount = places.filter(p => p.status === 'planned').length;
  
  // Simple estimation
  const totalCountriesEstimate = 195;
  const percentage = ((visitedCount / totalCountriesEstimate) * 100).toFixed(1);

  return (
    <div className="glass-panel" style={{ padding: '24px', marginBottom: '24px' }}>
      <h2 
        style={{ fontSize: '1.5rem', marginBottom: '16px', display: 'flex', alignItems: 'center', gap: '8px', cursor: 'pointer' }}
        onClick={() => setFilter('all')}
        title="点击清除筛选"
      >
        <Globe size={24} color="var(--accent-visited)" />
        我的旅行足迹
        {filter !== 'all' && <span style={{fontSize: '0.8rem', background: 'rgba(255,255,255,0.2)', padding: '2px 8px', borderRadius: '12px', color: '#fff', marginLeft: 'auto'}}>显示全部</span>}
      </h2>
      
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
        <div className="glass-panel-light" 
             style={{ 
               padding: '16px', textAlign: 'center', transition: 'all 0.2s', cursor: 'pointer',
               boxShadow: filter === 'visited' ? '0 0 0 2px var(--accent-visited)' : 'none'
             }}
             onClick={() => setFilter(filter === 'visited' ? 'all' : 'visited')}
             onMouseEnter={e => e.currentTarget.style.transform = 'translateY(-2px)'}
             onMouseLeave={e => e.currentTarget.style.transform = 'translateY(0)'}>
          <div style={{ fontSize: '2.5rem', fontWeight: '700', color: 'var(--accent-visited)' }}>
            {visitedCount}
          </div>
          <p style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '4px', margin: '4px 0 0 0' }}>
            <MapPin size={16} /> 已探索
          </p>
        </div>
        
        <div className="glass-panel-light" 
             style={{ 
               padding: '16px', textAlign: 'center', transition: 'all 0.2s', cursor: 'pointer',
               boxShadow: filter === 'planned' ? '0 0 0 2px var(--accent-planned)' : 'none'
             }}
             onClick={() => setFilter(filter === 'planned' ? 'all' : 'planned')}
             onMouseEnter={e => e.currentTarget.style.transform = 'translateY(-2px)'}
             onMouseLeave={e => e.currentTarget.style.transform = 'translateY(0)'}>
          <div style={{ fontSize: '2.5rem', fontWeight: '700', color: 'var(--accent-planned)' }}>
            {plannedCount}
          </div>
          <p style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '4px', margin: '4px 0 0 0' }}>
            <CalendarDays size={16} /> 计划中
          </p>
        </div>
      </div>

      <div style={{ marginTop: '24px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px' }}>
          <span style={{ fontSize: '0.9rem', color: 'var(--text-muted)' }}>探索世界进度</span>
          <span style={{ fontWeight: '600', color: 'var(--accent-visited)' }}>{percentage}%</span>
        </div>
        <div style={{ width: '100%', height: '8px', background: 'rgba(255,255,255,0.1)', borderRadius: '4px', overflow: 'hidden' }}>
          <div style={{ width: `${percentage}%`, height: '100%', background: 'linear-gradient(90deg, var(--accent-visited), #34d399)', transition: 'width 1s ease-in-out' }}></div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
