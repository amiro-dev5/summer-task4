import React, { useState, useEffect } from 'react';
import { 
  getStudents, 
  createStudent, 
  updateStudent,
  deleteStudent, 
  getStudentAnalytics 
} from './api/studentService';

function App() {
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(false);
  const [departmentFilter, setDepartmentFilter] = useState('');
  const [selectedAnalytics, setSelectedAnalytics] = useState(null);
  const [editingId, setEditingId] = useState(null);

  // Form State
  const [formData, setFormData] = useState({
    first_name: '',
    last_name: '',
    email: '',
    department: 'Software Engineering',
    gpa: '',
    skillsInput: ''
  });

  const fetchStudentsList = async () => {
    setLoading(true);
    try {
      const data = await getStudents(departmentFilter);
      setStudents(data);
    } catch (err) {
      console.error('Error fetching students:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchStudentsList();
  }, [departmentFilter]);

  const handleInputChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleEditClick = (student) => {
    setEditingId(student.id);
    setFormData({
      first_name: student.first_name,
      last_name: student.last_name,
      email: student.email,
      department: student.department,
      gpa: student.gpa,
      skillsInput: Array.isArray(student.skills) ? student.skills.join(', ') : ''
    });
  };

  const handleCancelEdit = () => {
    setEditingId(null);
    setFormData({
      first_name: '',
      last_name: '',
      email: '',
      department: 'Software Engineering',
      gpa: '',
      skillsInput: ''
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const parsedSkills = formData.skillsInput
        .split(',')
        .map((s) => s.trim())
        .filter((s) => s.length > 0);

      const payload = {
        first_name: formData.first_name,
        last_name: formData.last_name,
        email: formData.email,
        department: formData.department,
        gpa: parseFloat(formData.gpa),
        skills: parsedSkills
      };

      if (editingId) {
        await updateStudent(editingId, payload);
      } else {
        await createStudent(payload);
      }

      handleCancelEdit();
      fetchStudentsList();
    } catch (err) {
      console.error('Error saving student:', err);
      alert('Failed to save student record. Please check input values.');
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to remove this record?')) {
      try {
        await deleteStudent(id);
        fetchStudentsList();
      } catch (err) {
        console.error('Error deleting student:', err);
      }
    }
  };

  const handleViewAnalytics = async (id) => {
    try {
      const response = await getStudentAnalytics(id);
      if (response.success) {
        setSelectedAnalytics(response.data);
      }
    } catch (err) {
      console.error('Error fetching student analytics:', err);
    }
  };

  return (
    <div className="container">
      {/* Header Banner */}
      <header className="header">
        <h1>INSA Summer Students Performance Matrix</h1>
        <p>Academic Analytics & Skill Proficiency System | Full-Stack Portal</p>
      </header>

      <div className="grid-container">
        {/* Registration & Edit Form */}
        <div className="card">
          <h3>{editingId ? 'Edit Student Record' : 'Register Summer Student'}</h3>
          <form onSubmit={handleSubmit}>
            <div className="form-group">
              <label>First Name</label>
              <input
                type="text"
                name="first_name"
                className="form-control"
                value={formData.first_name}
                onChange={handleInputChange}
                required
              />
            </div>
            <div className="form-group">
              <label>Last Name</label>
              <input
                type="text"
                name="last_name"
                className="form-control"
                value={formData.last_name}
                onChange={handleInputChange}
                required
              />
            </div>
            <div className="form-group">
              <label>Email Address</label>
              <input
                type="email"
                name="email"
                className="form-control"
                value={formData.email}
                onChange={handleInputChange}
                required
              />
            </div>
            <div className="form-group">
              <label>Department</label>
              <select
                name="department"
                className="form-control"
                value={formData.department}
                onChange={handleInputChange}
              >
                <option value="Software Engineering">Software Engineering</option>
                <option value="Cybersecurity">Cybersecurity</option>
                <option value="Network & Infrastructure">Network & Infrastructure</option>
                <option value="Data Science">Data Science</option>
              </select>
            </div>
            <div className="form-group">
              <label>GPA (0.0 - 4.0)</label>
              <input
                type="number"
                step="0.01"
                min="0"
                max="4"
                name="gpa"
                className="form-control"
                value={formData.gpa}
                onChange={handleInputChange}
                required
              />
            </div>
            <div className="form-group">
              <label>Skills (Comma Separated)</label>
              <input
                type="text"
                name="skillsInput"
                className="form-control"
                placeholder="React, Django, Python, Networking"
                value={formData.skillsInput}
                onChange={handleInputChange}
              />
            </div>
            <button type="submit" className="btn btn-primary" style={{ width: '100%' }}>
              {editingId ? 'Update Record' : 'Save Record'}
            </button>
            {editingId && (
              <button
                type="button"
                className="btn"
                style={{ width: '100%', marginTop: '8px', backgroundColor: '#64748b', color: 'white' }}
                onClick={handleCancelEdit}
              >
                Cancel Edit
              </button>
            )}
          </form>
        </div>

        {/* Student List Table */}
        <div className="card">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '15px' }}>
            <h3 style={{ margin: 0 }}>Student Roster</h3>
            <select
              className="form-control"
              style={{ width: 'auto' }}
              value={departmentFilter}
              onChange={(e) => setDepartmentFilter(e.target.value)}
            >
              <option value="">All Departments</option>
              <option value="Software Engineering">Software Engineering</option>
              <option value="Cybersecurity">Cybersecurity</option>
              <option value="Network & Infrastructure">Network & Infrastructure</option>
              <option value="Data Science">Data Science</option>
            </select>
          </div>

          {loading ? (
            <p>Loading roster...</p>
          ) : (
            <table className="table">
              <thead>
                <tr>
                  <th>Name</th>
                  <th>Department</th>
                  <th>GPA</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {students.map((st) => (
                  <tr key={st.id}>
                    <td>
                      <strong>{st.full_name}</strong>
                      <div style={{ fontSize: '0.8rem', color: '#64748b' }}>{st.email}</div>
                    </td>
                    <td>{st.department}</td>
                    <td>{st.gpa}</td>
                    <td>
                      <button
                        className="btn btn-primary"
                        style={{ padding: '4px 8px', fontSize: '0.8rem', marginRight: '4px' }}
                        onClick={() => handleViewAnalytics(st.id)}
                      >
                        Analytics
                      </button>
                      <button
                        className="btn"
                        style={{ padding: '4px 8px', fontSize: '0.8rem', backgroundColor: '#f59e0b', color: 'white', marginRight: '4px' }}
                        onClick={() => handleEditClick(st)}
                      >
                        Edit
                      </button>
                      <button
                        className="btn"
                        style={{ padding: '4px 8px', fontSize: '0.8rem', backgroundColor: '#ef4444', color: 'white' }}
                        onClick={() => handleDelete(st.id)}
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                ))}
                {students.length === 0 && (
                  <tr>
                    <td colSpan="4" style={{ textAlign: 'center', color: '#64748b' }}>
                      No student records found.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          )}
        </div>
      </div>

      {/* Analytics Modal */}
      {selectedAnalytics && (
        <div style={{
          position: 'fixed',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          backgroundColor: 'rgba(0,0,0,0.5)',
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          zIndex: 1000
        }}>
          <div className="card" style={{ width: '450px', position: 'relative' }}>
            <h3>Student Performance Analytics</h3>
            <hr style={{ borderColor: 'var(--border-color)', margin: '12px 0' }} />
            
            <p><strong>Student Name:</strong> {selectedAnalytics.full_name}</p>
            <p><strong>GPA Score:</strong> {selectedAnalytics.gpa} / 4.0</p>
            
            <p>
              <strong>Academic Standing:</strong>{' '}
              <span className={`badge badge-${selectedAnalytics.status_indicator}`}>
                {selectedAnalytics.academic_standing}
              </span>
            </p>

            <p><strong>Skill Matrix Assessment:</strong> {selectedAnalytics.skill_matrix_level}</p>

            <div style={{ marginTop: '12px' }}>
              <strong>Registered Technical Skills:</strong>
              <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap', marginTop: '6px' }}>
                {selectedAnalytics.registered_skills.map((s, idx) => (
                  <span key={idx} className="badge badge-info">{s}</span>
                ))}
                {selectedAnalytics.registered_skills.length === 0 && <span>None</span>}
              </div>
            </div>

            <button
              className="btn btn-primary"
              style={{ marginTop: '20px', width: '100%' }}
              onClick={() => setSelectedAnalytics(null)}
            >
              Close Analytics
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;