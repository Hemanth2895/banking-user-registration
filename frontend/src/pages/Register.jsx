import React, { useState } from 'react';
import { register } from '../services/api.js';

const Register = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState(null);
  const [error, setError] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage(null);
    setError(null);

    if (!name || !email || !password) {
      setError('Please fill all fields');
      return;
    }

    setLoading(true);
    try {
      const payload = { name, email, password };
      const res = await register(payload);
      setMessage(res.data || 'User registered successfully');
      setName('');
      setEmail('');
      setPassword('');
    } catch (err) {
      if (err.response) {
        setError(err.response.data || 'Backend returned an error');
      } else if (err.request) {
        setError('No response from server. Is the backend running?');
        console.error('Request sent but no response:', err.request);
      } else {
        setError('Registration failed — please try again');
        console.error('Axios error:', err.message);
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <main>
      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label>Name</label>
          <input type="text" value={name} onChange={(e) => setName(e.target.value)} />
        </div>

        <div className="form-group">
          <label>Email</label>
          <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} />
        </div>

        <div className="form-group">
          <label>Password</label>
          <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} />
        </div>

        <button className="btn-primary" type="submit" disabled={loading}>
          {loading ? 'Registering...' : 'Register'}
        </button>

        {message && <p className="message success">{message}</p>}
        {error && <p className="message error">{error}</p>}
      </form>
    </main>
  );
};

export default Register;
