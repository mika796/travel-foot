import React, { useState, useEffect } from 'react';
import { auth, db, googleProvider } from './firebase';
import { onAuthStateChanged, signInWithPopup, signOut } from 'firebase/auth';
import { collection, onSnapshot, doc, setDoc, deleteDoc } from 'firebase/firestore';
import WorldMap from './components/WorldMap';
import Dashboard from './components/Dashboard';
import ItineraryPlanner from './components/ItineraryPlanner';

function App() {
  const [user, setUser] = useState(null);
  const [loadingAuth, setLoadingAuth] = useState(true);

  const [places, setPlaces] = useState([]);
  const [selectedLocation, setSelectedLocation] = useState(null);
  const [filter, setFilter] = useState('all');
  const [editingPlace, setEditingPlace] = useState(null);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
      setLoadingAuth(false);
    });
    return () => unsubscribe();
  }, []);

  useEffect(() => {
    if (!user) {
      setPlaces([]);
      return;
    }
    const placesRef = collection(db, 'users', user.uid, 'places');
    const unsubscribe = onSnapshot(placesRef, (snapshot) => {
      const placesData = [];
      snapshot.forEach(doc => {
        placesData.push({ id: doc.id, ...doc.data() });
      });
      setPlaces(placesData);
    }, (error) => {
      console.error("Error fetching places:", error);
    });
    return () => unsubscribe();
  }, [user]);

  const handleLogin = async () => {
    try {
      await signInWithPopup(auth, googleProvider);
    } catch (error) {
      console.error("Login failed:", error);
      alert("登录失败：" + error.message);
    }
  };

  const handleLogout = () => {
    signOut(auth);
  };

  const handleMapClick = (latlng) => {
    setSelectedLocation(latlng);
  };

  const handleDelete = async (id) => {
    if (!user) return;
    try {
      await deleteDoc(doc(db, 'users', user.uid, 'places', id));
    } catch (error) {
      console.error("Error deleting place", error);
    }
  };

  const handleEdit = (place) => {
    setEditingPlace(place);
  };

  const handleSavePlace = async (place) => {
    if (!user) return;
    try {
      await setDoc(doc(db, 'users', user.uid, 'places', place.id), place);
    } catch (error) {
      console.error("Error saving place", error);
    }
  };

  const filteredPlaces = filter === 'all' ? places : places.filter(p => p.status === filter);

  if (loadingAuth) {
    return <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '100vh', background: 'var(--bg-dark)' }}><div style={{color: 'white'}}>加载中...</div></div>;
  }

  if (!user) {
    return (
      <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '100vh', background: 'var(--bg-dark)' }}>
        <div className="glass-panel" style={{ padding: '40px', textAlign: 'center', maxWidth: '400px' }}>
          <h1 style={{ color: '#fff', marginBottom: '20px' }}>🌍 旅游足迹</h1>
          <p style={{ color: 'var(--text-muted)', marginBottom: '30px' }}>记录您探索世界的每一个角落，规划您的下一次冒险！</p>
          <button 
            onClick={handleLogin}
            style={{
              padding: '12px 24px',
              background: '#fff',
              color: '#000',
              border: 'none',
              borderRadius: '8px',
              fontSize: '1rem',
              fontWeight: '600',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              gap: '10px',
              margin: '0 auto'
            }}
          >
            <img src="https://www.gstatic.com/firebasejs/ui/2.0.0/images/auth/google.svg" alt="Google" style={{width: '20px', height: '20px'}} />
            使用 Google 账号登录
          </button>
        </div>
      </div>
    );
  }

  return (
    <div style={{ position: 'relative', width: '100vw', height: '100vh', overflow: 'hidden' }}>
      <WorldMap 
        places={filteredPlaces} 
        onAddPlace={handleMapClick} 
        onDelete={handleDelete}
        onEdit={handleEdit}
      />
      
      {/* Sidebar overlay */}
      <div style={{
        position: 'absolute',
        top: 0,
        left: 0,
        width: '400px',
        maxWidth: '100%',
        height: '100vh',
        padding: '24px',
        display: 'flex',
        flexDirection: 'column',
        zIndex: 1000,
        pointerEvents: 'none'
      }}>
        <div className="sidebar-scroll" style={{ 
          pointerEvents: 'auto', 
          display: 'flex', 
          flexDirection: 'column', 
          height: '100%',
          overflowY: 'auto',
          paddingRight: '4px'
        }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px', flexShrink: 0 }}>
            <div style={{ color: 'white', display: 'flex', alignItems: 'center', gap: '8px' }}>
              <img src={user.photoURL} alt="avatar" style={{width: '32px', height: '32px', borderRadius: '50%', objectFit: 'cover'}} onError={(e) => e.target.style.display='none'} />
              <span style={{ fontSize: '0.9rem', fontWeight: '600' }}>{user.displayName}</span>
            </div>
            <button onClick={handleLogout} style={{ padding: '6px 12px', background: 'rgba(255,255,255,0.1)', color: 'white', border: '1px solid rgba(255,255,255,0.2)', borderRadius: '6px', cursor: 'pointer', fontSize: '0.8rem' }}>退出登录</button>
          </div>
          <Dashboard places={places} filter={filter} setFilter={setFilter} />
          <ItineraryPlanner 
            places={filteredPlaces} 
            allPlaces={places}
            setPlaces={setPlaces}
            selectedLocation={selectedLocation}
            setSelectedLocation={setSelectedLocation}
            filter={filter}
            setFilter={setFilter}
            editingPlace={editingPlace}
            setEditingPlace={setEditingPlace}
            onDelete={handleDelete}
            onEdit={handleEdit}
            onSavePlace={handleSavePlace}
          />
        </div>
      </div>
    </div>
  );
}

export default App;
