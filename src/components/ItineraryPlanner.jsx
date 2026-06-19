import React, { useState, useEffect } from 'react';
import { Plus, Navigation, MapPin, Trash2, X, Edit2, Check } from 'lucide-react';

const ItineraryPlanner = ({ places, allPlaces, selectedLocation, setSelectedLocation, filter, editingPlace, setEditingPlace, onDelete, onEdit, onSavePlace }) => {
  const [name, setName] = useState('');
  const [status, setStatus] = useState('planned');
  const [date, setDate] = useState('');
  const [notes, setNotes] = useState('');

  useEffect(() => {
    if (editingPlace) {
      setName(editingPlace.name);
      setStatus(editingPlace.status);
      setDate(editingPlace.date || '');
      setNotes(editingPlace.notes || '');
      setSelectedLocation({ lat: editingPlace.lat, lng: editingPlace.lng });
    }
  }, [editingPlace, setSelectedLocation]);

  const handleDelete = (id) => {
    onDelete(id);
  };

  const handleAdd = async (e) => {
    e.preventDefault();
    if (!name.trim()) {
      alert("请输入地点名称");
      return;
    }
    
    let lat, lng;

    if (selectedLocation) {
      lat = selectedLocation.lat;
      lng = selectedLocation.lng;
    } else {
      // Auto-geocoding if no map location is clicked
      try {
        const response = await fetch(`https://nominatim.openstreetmap.org/search?format=json&q=${encodeURIComponent(name)}&limit=1`, {
          headers: {
            'Accept-Language': 'zh-CN,zh;q=0.9,en;q=0.8'
          }
        });
        const data = await response.json();
        if (data && data.length > 0) {
          lat = parseFloat(data[0].lat);
          lng = parseFloat(data[0].lon);
        } else {
          alert(`无法自动识别“${name}”的位置。可能是地名太模糊。请尝试更详细的名称，或者直接在右侧地图上点击选点！`);
          return;
        }
      } catch (error) {
        console.error("Geocoding failed:", error);
        alert("位置搜索服务暂时不可用，请直接在地图上点击选点！");
        return;
      }
    }

    if (editingPlace) {
      const updatedPlace = { ...editingPlace, name, status, date, notes, lat, lng };
      onSavePlace(updatedPlace);
      setEditingPlace(null);
    } else {
      const newPlace = {
        id: Date.now().toString(),
        name,
        status,
        date,
        notes,
        lat,
        lng
      };
      onSavePlace(newPlace);
    }

    setName('');
    setDate('');
    setNotes('');
    setSelectedLocation(null);
  };

  const handleCancelEdit = () => {
    setEditingPlace(null);
    setName('');
    setDate('');
    setNotes('');
    setSelectedLocation(null);
  };

  return (
    <div className="glass-panel" style={{ padding: '24px', display: 'flex', flexDirection: 'column', flex: 1, minHeight: 0 }}>
      <h3 style={{ fontSize: '1.2rem', marginBottom: '16px', display: 'flex', alignItems: 'center', gap: '8px' }}>
        <Navigation size={20} color="var(--accent-planned)" />
        {editingPlace ? '编辑地点与行程' : '添加地点与行程'}
      </h3>
      
      <form onSubmit={handleAdd} style={{ display: 'flex', flexDirection: 'column', gap: '12px', flexShrink: 0 }}>
        <div>
          <label style={{ display: 'block', fontSize: '0.85rem', color: 'var(--text-muted)', marginBottom: '4px' }}>地点名称 *</label>
          <input 
            type="text" 
            value={name} 
            onChange={(e) => setName(e.target.value)} 
            placeholder="例如：纽约" 
            style={{ width: '100%' }}
            required
          />
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
          <div>
            <label style={{ display: 'block', fontSize: '0.85rem', color: 'var(--text-muted)', marginBottom: '4px' }}>状态</label>
            <select 
              value={status} 
              onChange={(e) => setStatus(e.target.value)}
              style={{ 
                width: '100%', 
                padding: '0.75rem', 
                borderRadius: '8px', 
                background: 'rgba(15, 23, 42, 0.6)', 
                border: '1px solid var(--glass-border)',
                color: 'var(--text-color)',
                fontFamily: 'var(--font-main)',
                outline: 'none'
              }}
            >
              <option value="visited">已访问</option>
              <option value="planned">计划中</option>
            </select>
          </div>
          <div>
            <label style={{ display: 'block', fontSize: '0.85rem', color: 'var(--text-muted)', marginBottom: '4px' }}>日期 (可选)</label>
            <input 
              type="date" 
              value={date} 
              onChange={(e) => setDate(e.target.value)} 
              style={{ width: '100%' }}
            />
          </div>
        </div>

        {selectedLocation && (
          <div style={{ fontSize: '0.85rem', color: 'var(--accent-planned)', display: 'flex', alignItems: 'center', gap: '4px', justifyContent: 'space-between', background: 'rgba(236, 72, 153, 0.1)', padding: '6px 8px', borderRadius: '6px' }}>
            <span style={{display: 'flex', alignItems: 'center', gap: '4px'}}>
              <MapPin size={14} /> 已选坐标: {selectedLocation.lat.toFixed(2)}, {selectedLocation.lng.toFixed(2)}
            </span>
            <X size={14} style={{cursor: 'pointer'}} onClick={() => setSelectedLocation(null)} title="清除坐标" />
          </div>
        )}
        {!selectedLocation && (
           <div style={{ fontSize: '0.85rem', color: 'var(--text-muted)', display: 'flex', alignItems: 'center', gap: '4px' }}>
             提示：若不点地图，将自动搜索地名坐标
           </div>
        )}

        <div>
          <label style={{ display: 'block', fontSize: '0.85rem', color: 'var(--text-muted)', marginBottom: '4px' }}>旅行笔记 (可选)</label>
          <textarea 
            value={notes} 
            onChange={(e) => setNotes(e.target.value)} 
            placeholder="写下关于这次旅行的感受或计划..." 
            rows="2"
            style={{ width: '100%', resize: 'none' }}
          />
        </div>

        <div style={{ display: 'flex', gap: '8px', marginTop: '4px' }}>
          <button 
            type="submit" 
            style={{ 
              flex: 1,
              padding: '12px', 
              background: 'var(--accent-planned)', 
              color: '#fff', 
              borderRadius: '8px',
              fontWeight: '600',
              fontSize: '1rem',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '8px',
              border: 'none',
              cursor: 'pointer'
            }}
            onMouseEnter={e => e.currentTarget.style.filter = 'brightness(1.1)'}
            onMouseLeave={e => e.currentTarget.style.filter = 'brightness(1)'}
          >
            {editingPlace ? <Check size={18} /> : <Plus size={18} />} 
            {editingPlace ? '保存修改' : '添加到足迹'}
          </button>
          
          {editingPlace && (
            <button 
              type="button" 
              onClick={handleCancelEdit}
              style={{ 
                padding: '12px', 
                background: 'transparent', 
                color: 'var(--text-color)', 
                border: '1px solid var(--glass-border)',
                borderRadius: '8px',
                fontWeight: '600',
                fontSize: '1rem',
                cursor: 'pointer'
              }}
              onMouseEnter={e => e.currentTarget.style.background = 'rgba(255,255,255,0.1)'}
              onMouseLeave={e => e.currentTarget.style.background = 'transparent'}
            >
              取消
            </button>
          )}
        </div>
      </form>
      
      <div style={{ marginTop: '24px', flex: 1, overflowY: 'auto', paddingRight: '4px' }}>
        <h4 style={{ fontSize: '1rem', marginBottom: '12px', color: 'var(--text-muted)' }}>
          {filter === 'all' ? '我的行程列表' : (filter === 'visited' ? '已探索的地点' : '计划中的地点')}
        </h4>
        {places.length === 0 ? (
          <p style={{ textAlign: 'center', margin: '20px 0', opacity: 0.5 }}>暂无记录</p>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
            {places.slice().reverse().map(place => (
              <div key={place.id} className="glass-panel-light" style={{ padding: '12px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div style={{flex: 1, minWidth: 0, paddingRight: '12px'}}>
                  <div style={{ fontWeight: '600', fontSize: '0.95rem', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{place.name}</div>
                  <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>{place.date || '未设置日期'}</div>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <div style={{ 
                    padding: '4px 8px', 
                    borderRadius: '12px', 
                    fontSize: '0.75rem', 
                    fontWeight: '600',
                    background: place.status === 'visited' ? 'rgba(16, 185, 129, 0.2)' : 'rgba(236, 72, 153, 0.2)',
                    color: place.status === 'visited' ? 'var(--accent-visited)' : 'var(--accent-planned)',
                    whiteSpace: 'nowrap'
                  }}>
                    {place.status === 'visited' ? '已访问' : '计划中'}
                  </div>
                  <Edit2 
                    size={16} 
                    color="rgba(255,255,255,0.4)" 
                    style={{cursor: 'pointer', transition: 'color 0.2s'}}
                    onClick={() => onEdit(place)}
                    onMouseEnter={e => e.currentTarget.style.color = '#3b82f6'}
                    onMouseLeave={e => e.currentTarget.style.color = 'rgba(255,255,255,0.4)'}
                    title="编辑"
                  />
                  <Trash2 
                    size={16} 
                    color="rgba(255,255,255,0.4)" 
                    style={{cursor: 'pointer', transition: 'color 0.2s'}}
                    onClick={() => handleDelete(place.id)}
                    onMouseEnter={e => e.currentTarget.style.color = '#ef4444'}
                    onMouseLeave={e => e.currentTarget.style.color = 'rgba(255,255,255,0.4)'}
                    title="删除"
                  />
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default ItineraryPlanner;
