import React, { useState } from 'react';
import { Search, Download, Filter, Plus, Grid, List as ListIcon, ChevronLeft, ChevronRight, Award, Shield, UserCog, Handshake, Megaphone, IdCard, Network } from 'lucide-react';
import { employees } from '../data';

const GridView = ({ data }) => {
    return (
        <div className="grid-view">
            {data.map(emp => (
                <div key={emp.id} className={`employee-card ${emp.name === 'Emily Baker' ? 'notselected' : ''}`}>
                    <div className="avatar-container">
                        <img src={emp.avatar} alt={emp.name} className="avatar" />
                        {emp.badge && (
                            <div className="badge">
                                {emp.badge === 'award' ? <Award size={14} /> :
                                    emp.badge === 'shield' ? <Shield size={14} /> :
                                        emp.badge === 'head' ? <UserCog size={14} /> :
                                            emp.badge === 'handshake' ? <Handshake size={14} /> :
                                                emp.badge === 'megaphone' ? <Megaphone size={14} /> :
                                                    <IdCard size={14} />}
                            </div>
                        )}
                    </div>
                    <div className="employee-name">{emp.name}</div>
                    <div className="employee-role">{emp.role}</div>
                    <div className="status-dots">
                        {emp.dots.map((color, i) => (
                            <div key={i} className="dot" style={{ backgroundColor: color }}></div>
                        ))}
                    </div>
                </div>
            ))}
        </div>
    );
};

const ListView = ({ data }) => {
    return (
        <div className="list-view">
            <table className="list-table">
                <thead>
                    <tr>
                        <th>Code</th>
                        <th>Name</th>
                        <th>Role</th>
                        <th>Status</th>
                        <th>Badges</th>
                    </tr>
                </thead>
                <tbody>
                    {data.map((emp) => (
                        <tr key={emp.id}>
                            <td>{emp.code}</td>
                            <td style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                                <img src={emp.avatar} alt={emp.name} style={{ width: '40px', height: '40px', borderRadius: '50%', objectFit: 'cover' }} />
                                <span style={{ fontWeight: '500', color: 'var(--text-primary)' }}>{emp.name}</span>
                            </td>
                            <td>{emp.role}</td>
                            <td>
                                <div className="status-dots">
                                    {emp.dots.map((color, i) => (
                                        <div key={i} className="dot" style={{ backgroundColor: color }}></div>
                                    ))}
                                </div>
                            </td>
                            <td>
                                {emp.badge && (
                                    <div style={{ background: '#f3f4f6', width: '28px', height: '28px', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                                        {emp.badge === 'award' ? <Award size={14} /> : <Shield size={14} />}
                                    </div>
                                )}
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
};

const MainContent = () => {
    const [view, setView] = useState('grid');
    const [searchQuery, setSearchQuery] = useState('');

    const filteredEmployees = employees.map((emp, index) => ({
        ...emp,
        code: `EMP-${1000 + index}`
    })).filter(emp => {
        const query = searchQuery.toLowerCase();
        return emp.name.toLowerCase().includes(query) || emp.code.toLowerCase().includes(query);
    });

    return (
        <main className="content-area">
            <div className="toolbar">
                <div className="search-box">
                    <Search size={16} color="#9ca3af" />
                    <input
                        type="text"
                        placeholder="Search by Employee Name or Number"
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                    />
                </div>

                <div className="toolbar-actions">
                    <button className="action-btn download-highlight">
                        <Download size={16} />
                    </button>
                    <button className="action-btn">
                        <Filter size={16} />
                    </button>
                    <button className="action-btn add-btn">
                        <Plus size={16} />
                    </button>

                    <div className="view-toggles">
                        <button
                            className={`view-btn ${view === 'grid' ? 'active' : ''}`}
                            onClick={() => setView('grid')}
                        >
                            <Grid size={18} color={view === 'grid' ? '#1a1a1a' : '#6b7280'} fill={view === 'grid' ? "#1a1a1a" : "none"} />
                        </button>
                        <button
                            className={`view-btn ${view === 'list' ? 'active' : ''}`}
                            onClick={() => setView('list')}
                        >
                            <ListIcon size={18} color={view === 'list' ? '#1a1a1a' : '#6b7280'} />
                        </button>
                        <button
                            className={`view-btn ${view === 'org' ? 'active' : ''}`}
                            onClick={() => setView('org')}
                        >
                            <Network size={18} color={view === 'org' ? '#1a1a1a' : '#6b7280'} />
                        </button>
                    </div>
                </div>
            </div>

            {view === 'grid' ? <GridView data={filteredEmployees} /> : <ListView data={filteredEmployees} />}

            <div className="pagination">
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <span>Rows per page:</span>
                    <select style={{ border: 'none', background: 'transparent', outline: 'none', fontWeight: '500', cursor: 'pointer' }}>
                        <option>100</option>
                        <option>50</option>
                        <option>25</option>
                    </select>
                </div>

                <div className="pagination-controls">
                    <span>1-100 of 500</span>
                    <button className="pagination-btn"><ChevronLeft size={16} /></button>
                    <button className="pagination-btn"><ChevronRight size={16} /></button>
                </div>
            </div>
        </main>
    );
};

export default MainContent;
