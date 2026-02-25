import React, { useState } from 'react';
import { Home, User, Users, Briefcase, FileText, Settings, ChevronRight, ChevronDown, ChevronsLeft, Menu, UsersRound, FolderGit2 } from 'lucide-react';

const Sidebar = ({ isOpen, toggleSidebar }) => {
    const [isMyInfoExpanded, setIsMyInfoExpanded] = useState(true);

    return (
        <aside className={`sidebar ${isOpen ? 'open' : ''}`}>
            <div className="sidebar-header">
                <div className="logo">CORE</div>
                <button className="collapse-btn" onClick={toggleSidebar}>
                    {isOpen ? <ChevronsLeft size={20} /> : <ChevronsLeft size={20} />}
                </button>
            </div>

            <div className="nav-list">
                <div className="nav-item">
                    <div className="nav-item-left">
                        <Home size={18} />
                        <span>Home</span>
                    </div>
                </div>

                <div className="nav-item">
                    <div className="nav-item-left">
                        <Users size={18} />
                        <span>My Info</span>
                    </div>
                    <ChevronRight size={16} />
                </div>



                <div className="nav-item active">
                    <div className="nav-item-left">
                        <User size={18} />
                        <span>People</span>
                    </div>
                </div>

                <div className="nav-item">
                    <div className="nav-item-left">
                        <UsersRound size={18} />
                        <span>Team Management</span>
                    </div>
                    <ChevronRight size={16} />
                </div>

                <div className="nav-item ">
                    <div className="nav-item-left">
                        <FolderGit2 size={18} />
                        <span>Project Setup</span>
                    </div>
                    <ChevronRight size={16} />
                </div>

                <div className="nav-item">
                    <div className="nav-item-left">
                        <Briefcase size={18} />
                        <span>Hiring</span>
                    </div>
                </div>

                <div className="nav-item">
                    <div className="nav-item-left">
                        <FileText size={18} />
                        <span>Report</span>
                    </div>
                </div>
            </div>

            <div className="sidebar-footer">
                <div className="nav-item">
                    <div className="nav-item-left">
                        <Settings size={18} />
                        <span>Settings</span>
                    </div>
                </div>
            </div>
        </aside>
    );
};

export default Sidebar;
