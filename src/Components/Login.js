import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

function Login() {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    if (username === 'Arjun' && password === 'Arjun005') {
      localStorage.setItem('isLoggedIn', 'true');
      navigate('/add-note');
    } else {
      alert('Login failed!');
    }
  };

  return (
    <div 
      className="d-flex justify-content-center align-items-center" 
      style={{
        minHeight: '100vh',
        backgroundImage: 'url(/mete.webp)',
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundRepeat: 'no-repeat'
      }}
    >
      <div className="col-md-4">
          <div className="card" style={{backgroundColor: 'rgba(255, 255, 255, 0.2)', backdropFilter: 'blur(10px)', border: '1px solid rgba(255, 255, 255, 0.3)'}}>
            <div className="card-body">
              <h3 className="text-center mb-4" style={{color: 'white', fontWeight: 'bold', letterSpacing: '1px', fontStyle: 'italic'}}>MeteorNotes Login</h3>
              <form onSubmit={handleSubmit}>
                <div className="mb-3">
                  <input
                    type="text"
                    className="form-control"
                    placeholder="Username"
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                    autoComplete="username"
                    required
                  />
                </div>
                <div className="mb-3">
                  <div className="input-group">
                    <input
                      type={showPassword ? 'text' : 'password'}
                      className="form-control"
                      placeholder="Password"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      autoComplete="current-password"
                      required
                    />
                    <button
                      type="button"
                      className="btn btn-outline-secondary"
                      onClick={() => setShowPassword(!showPassword)}
                    >
                     {showPassword ? 'Hide' : 'Show'}

                    </button>
                  </div>
                </div>
                <button type="submit" className="btn btn-primary w-100">
                  Submit
                </button>
              </form>
            </div>
          </div>
      </div>
    </div>
  );
}

export default Login;