import React, { useState } from 'react';
import { useAuth } from '../hooks/useAuth';
import { useNavigate, Link } from 'react-router-dom';

const ALL_SKILLS = ['react','vue','css','html','node','express','django','java','python','tensorflow','pytorch','ml','ai','figma','ux','ui','docker','aws','kubernetes'];

const Register = () => {
  const [formData, setFormData] = useState({ name: '', email: '', password: '', role: 'member', skills: [] });
  const { register } = useAuth();
  const navigate = useNavigate();

  const handleSkillToggle = (skill) => {
    if (formData.skills.includes(skill)) {
      setFormData({ ...formData, skills: formData.skills.filter(s => s !== skill) });
    } else {
      setFormData({ ...formData, skills: [...formData.skills, skill] });
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await register(formData);
      navigate('/');
    } catch (err) {
      alert('Registration Failed');
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-sidebar text-white py-10">
      <div className="bg-white text-gray-900 p-8 rounded-xl shadow-lg w-full max-w-lg">
        <h2 className="text-3xl font-bold text-center text-primary mb-6">Create Account</h2>
        <form onSubmit={handleSubmit} className="space-y-4">
          <input type="text" placeholder="Full Name" required value={formData.name} onChange={e=>setFormData({...formData, name:e.target.value})} className="w-full border p-2 rounded" />
          <input type="email" placeholder="Email" required value={formData.email} onChange={e=>setFormData({...formData, email:e.target.value})} className="w-full border p-2 rounded" />
          <input type="password" placeholder="Password" required value={formData.password} onChange={e=>setFormData({...formData, password:e.target.value})} className="w-full border p-2 rounded" />
          
          <div>
             <label className="block text-sm font-medium mb-2">My Skills</label>
             <div className="flex flex-wrap gap-2">
                {ALL_SKILLS.map(skill => (
                  <span key={skill} onClick={() => handleSkillToggle(skill)} 
                        className={`cursor-pointer px-3 py-1 text-xs rounded-full border ${formData.skills.includes(skill) ? 'bg-primary text-white border-primary' : 'bg-gray-100 text-gray-600'}`}>
                    {skill}
                  </span>
                ))}
             </div>
          </div>

          <button type="submit" className="w-full bg-primary hover:bg-indigo-600 text-white font-bold py-2 px-4 rounded transition">
            Register
          </button>
        </form>
        <p className="mt-4 text-center text-sm">
          Already have an account? <Link to="/login" className="text-primary hover:underline">Login</Link>
        </p>
      </div>
    </div>
  );
};
export default Register;
