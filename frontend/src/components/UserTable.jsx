import { useEffect, useState } from "react";
import {getAllUsers,deleteUser,exportUsers} from "../services/api";
import SignUpModal from "./SignUpModal";
import DeleteModal from "./DeleteModal";
import SuccessModal from "./SuccessModal";
import ExportLoading from "./ExportLoading";
import '../style/UserTable.css';
export default function UserTable(){
    const [users,setUsers] = useState([]);
    const [selected,setSelected] = useState([]);
    const [showSignup, setShowSignup] = useState(false)
    const [deleteId, setDeleteId] = useState(null)
    const [successMsg, setSuccessMsg] = useState('')
    const [loadingExport, setLoadingExport] = useState(false)
    const [page, setPage] = useState(1);
    const [total, setTotal] = useState(0);
    const [sortBy, setSortBy] = useState('id');
    const [sortOrder, setSortOrder] = useState('DESC');
    const limit = 5;

    const fetchUsers = async () => {
        try {
            const res = await getAllUsers(page, limit, sortBy, sortOrder);
            setUsers(res.data.data);
            setTotal(res.data.total);
        } catch (error) {
            console.error("Error fetching users:", error);
        }
    };

    useEffect(() => {
        fetchUsers();
    }, [page, sortBy, sortOrder])

    const handleSort = (column) => {
        if (sortBy === column) {
            setSortOrder(sortOrder === 'ASC' ? 'DESC' : 'ASC');
        } else {
            setSortBy(column);
            setSortOrder('ASC');
        }
        setPage(1); // Reset to page 1 when sorting
    }

    const renderSortIcon = (column) => {
        if (sortBy !== column) return <span style={{ color: '#ccc', marginLeft: 5 }}>↕</span>;
        return <span style={{ marginLeft: 5 }}>{sortOrder === 'ASC' ? '↑' : '↓'}</span>;
    }

    const toggleSelect = (id) => {
        setSelected(prev => prev.includes(id) ? prev.filter(i => i !== id) : [...prev, id])
    }

    const handleExport = async () => {
        try {
            setLoadingExport(true);
            const res = await exportUsers(selected);
            const blob = new Blob([res.data], { type: "text/csv" });
            const url = URL.createObjectURL(blob);
            const link = document.createElement("a");
            link.href = url;
            link.download = "users.csv";
            link.click();
            URL.revokeObjectURL(url);
        } catch (error) {
            console.error("Export error:", error);
        } finally {
            setLoadingExport(false);
        }
    }
    const handleDelete = async (id) => {
        try {
            await deleteUser(id);
            setDeleteId(null);
            setSuccessMsg('User deleted successfully')
            fetchUsers();
        } catch (error) {
            alert(error.response?.data?.message || 'Delete error');
        }
    }

    const handleSelectAll = (e) => {
        if (e.target.checked) {
            setSelected(users.map(u => u.id));
        } else {
            setSelected([]);
        }
    }

    const from = (page - 1) * limit + 1;
    const to = Math.min(page * limit, total);

    return (
        <div className="container">
            <div className="actions">
                <button className="signup-btn" onClick={() => setShowSignup(true)}>SIGN UP</button>
                <button className="export-btn"
                    disabled={!selected.length}
                    onClick={handleExport}>
                    EXPORT
                </button>
            </div>
            
            <div className="table-card">
                <table>
                    <thead>
                        <tr>
                            <th width="40">
                                <input
                                    type="checkbox"
                                    onChange={handleSelectAll}
                                    checked={users.length > 0 && selected.length === users.length}
                                />
                            </th>
                            <th onClick={() => handleSort('first_name')} style={{ cursor: 'pointer' }}>
                                First Name {renderSortIcon('first_name')}
                            </th>
                            <th onClick={() => handleSort('last_name')} style={{ cursor: 'pointer' }}>
                                Last Name {renderSortIcon('last_name')}
                            </th>
                            <th onClick={() => handleSort('email')} style={{ cursor: 'pointer' }}>
                                Email {renderSortIcon('email')}
                            </th>
                            <th width="100">Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {
                            users.map(user => (
                                <tr key={user.id}>
                                    <td>
                                        <input
                                            type="checkbox"
                                            checked={selected.includes(user.id)}
                                            onChange={() => toggleSelect(user.id)}
                                        />
                                    </td>
                                    <td>{user.first_name}</td>
                                    <td>{user.last_name}</td>
                                    <td>{user.email}</td>
                                    <td>
                                        <button className="delete-btn" onClick={() => setDeleteId(user.id)}>DELETE</button>
                                    </td>
                                </tr>
                            ))
                        }
                    </tbody>
                </table>

                {total > 0 &&
                    <div className="pagination">
                        <span style={{ fontSize: 13, color: '#666' }}>{from}-{to} of {total}</span>
                        <div style={{ display: 'flex', gap: 15 }}>
                            <button
                                disabled={page === 1}
                                onClick={() => setPage(page - 1)}
                                style={{ border: 'none', background: 'none', cursor: 'pointer', fontSize: 18, color: page === 1 ? '#ccc' : '#333' }}
                            >
                                &lt;
                            </button>
                            <button
                                disabled={to >= total}
                                onClick={() => setPage(page + 1)}
                                style={{ border: 'none', background: 'none', cursor: 'pointer', fontSize: 18, color: to >= total ? '#ccc' : '#333' }}
                            >
                                &gt;
                            </button>
                        </div>
                    </div>
                }
            </div>

            {/* MODALS */}
            {showSignup &&
                <SignUpModal
                    onClose={() => setShowSignup(false)}
                    onSuccess={async (email) => {
                        setSuccessMsg(`the user with email ${email} added successfully`)
                        await fetchUsers()
                    }} />
            }
            {deleteId &&
                <DeleteModal
                    onClose={() => setDeleteId(null)}
                    onConfirm={() => handleDelete(deleteId)}
                />
            }
            {successMsg &&
                <SuccessModal
                    message={successMsg}
                    onClose={() => setSuccessMsg('')}
                />
            }
            {loadingExport && <ExportLoading />}
        </div>
    )
}