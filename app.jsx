
const { useState, useEffect } = React;

// ── Icons (inline SVG components) ──────────────────────────
const Icon = ({ d, size = 16 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none"
    stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d={d} />
  </svg>
);
const BellIcon   = () => <Icon d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9M13.73 21a2 2 0 0 1-3.46 0"/>;
const HelpIcon   = () => <Icon d="M12 22c5.52 0 10-4.48 10-10S17.52 2 12 2 2 6.48 2 12s4.48 10 10 10zm0-6v-2m0-4h.01"/>;
const ChevDown   = () => <Icon d="M6 9l6 6 6-6" size={14}/>;
const CalIcon    = () => <Icon d="M8 2v4M16 2v4M3 10h18M5 4h14a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2z" size={14}/>;
const ResetIcon  = () => <Icon d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8" size={14}/>;
const BackIcon   = () => <Icon d="M19 12H5m7-7-7 7 7 7" size={14}/>;
const FilterIcon = () => <Icon d="M4 6h16M7 12h10M10 18h4" size={15}/>;
const SearchIcon = () => <Icon d="m21 21-4.35-4.35M17 11A6 6 0 1 1 5 11a6 6 0 0 1 12 0z" size={14}/>;
const PlusIcon   = () => <Icon d="M12 5v14M5 12h14" size={14}/>;
const UploadIcon = () => <Icon d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M17 8l-5-5-5 5M12 3v12" size={14}/>;
const DownloadIcon=()=> <Icon d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M7 10l5 5 5-5M12 15V3" size={14}/>;
const EditIcon   = () => <Icon d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7M18.5 2.5a2.12 2.12 0 0 1 3 3L12 15l-4 1 1-4Z" size={14}/>;
const CopyIcon   = () => <Icon d="M8 17.929H6c-1.105 0-2-.912-2-2.036V5.036C4 3.91 4.895 3 6 3h8c1.105 0 2 .911 2 2.036v1.866m-6 .17h8c1.105 0 2 .91 2 2.035v10.857C20 21.09 19.105 22 18 22h-8c-1.105 0-2-.911-2-2.036V9.107c0-1.124.895-2.036 2-2.036z" size={14}/>;
const ClipIcon   = () => <Icon d="M21.44 11.05l-9.19 9.19a6 6 0 0 1-8.49-8.49l8.57-8.57A4 4 0 1 1 18 8.84l-8.59 8.57a2 2 0 0 1-2.83-2.83l8.49-8.48" size={14}/>;
const TrashIcon  = () => <Icon d="M3 6h18M8 6V4h8v2M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6" size={14}/>;
const ConvertIcon= () => <Icon d="M8 3 4 7l4 4M4 7h16M16 21l4-4-4-4M20 17H4" size={12}/>;

// ── Sample Data ──────────────────────────────────────────────
const INITIAL_ROWS = [
  { id:1, code:"PRJ-2024-X102", desc:"Wind Turbine Assembly",     date:"12 Oct 2023", status:"Executed",     currency:"USD", value:"$1,420,000", sm:"John Smith",    smInit:"JS", smColor:"#1e6fb5", custStatus:"AWAITING PO",    custClass:"cust-awaiting" },
  { id:2, code:"PRJ-2024-K449", desc:"Solar Array Optimization",  date:"28 Oct 2023", status:"Non Executed", currency:"EUR", value:"€890,000",   sm:"Maria Anders",  smInit:"MA", smColor:"#8e44ad", custStatus:"REVISION REQ.",  custClass:"cust-revision" },
  { id:3, code:"PRJ-2023-V912", desc:"Hydro Plant Refurbishment", date:"05 Nov 2023", status:"Draft",        currency:"USD", value:"$2,100,000", sm:"Robert King",   smInit:"RK", smColor:"#27ae60", custStatus:"INTERNAL REVIEW",custClass:"cust-internal" },
  { id:4, code:"PRJ-2024-A301", desc:"Pulp Mill Automation",      date:"18 Nov 2023", status:"Executed",     currency:"EUR", value:"€3,400,000", sm:"Sarah Chen",    smInit:"SC", smColor:"#e67e22", custStatus:"APPROVED",       custClass:"cust-approved" },
  { id:5, code:"PRJ-2023-B188", desc:"Paper Machine Upgrade",     date:"02 Dec 2023", status:"Non Executed", currency:"USD", value:"$760,000",   sm:"James Patel",   smInit:"JP", smColor:"#c0392b", custStatus:"REVISION REQ.",  custClass:"cust-revision" },
];

const STATUS_BADGE = {
  "Executed":     "badge-executed",
  "Non Executed": "badge-non-exec",
  "Draft":        "badge-draft",
};

// ── Bar Chart ────────────────────────────────────────────────
const BarChart = ({ data, activeIdx }) => {
  const max = Math.max(...data.map(d => d.val));
  return (
    <div className="bar-chart">
      {data.map((d, i) => {
        const h = Math.max(8, Math.round((d.val / max) * 50));
        const active = i === activeIdx;
        return (
          <div key={i} className="bar-col" title={`${d.label}: ${d.val}%`}>
            {active && <span className="bar-label-top">{d.val}%</span>}
            <div className="bar" style={{ height: h, background: active ? '#1e6fb5' : '#d0dff0' }} />
          </div>
        );
      })}
    </div>
  );
};

// ── Toast ────────────────────────────────────────────────────
const Toast = ({ msg, type, onDone }) => {
  useEffect(() => {
    const t = setTimeout(onDone, 2800);
    return () => clearTimeout(t);
  }, []);
  return <div className={`toast ${type}`}>{msg}</div>;
};

// ── Add/Edit Modal ───────────────────────────────────────────
const ProjectModal = ({ project, onClose, onSave }) => {
  const empty = { code:'', desc:'', date:'', status:'Draft', currency:'USD', value:'', sm:'', custStatus:'AWAITING PO' };
  const [form, setForm] = useState(project || empty);
  const set = (k, v) => setForm(f => ({ ...f, [k]: v }));

  const handleSave = () => {
    if (!form.code || !form.sm) return;
    const smWords = form.sm.trim().split(' ');
    const smInit  = smWords.map(w => w[0]).join('').toUpperCase().slice(0,2);
    const colors  = ['#1e6fb5','#8e44ad','#27ae60','#e67e22','#c0392b','#16a085'];
    const smColor = colors[Math.abs(form.code.charCodeAt(4) || 0) % colors.length];
    const custClass = { 'AWAITING PO':'cust-awaiting','REVISION REQ.':'cust-revision','INTERNAL REVIEW':'cust-internal','APPROVED':'cust-approved' }[form.custStatus] || 'cust-awaiting';
    onSave({ ...form, smInit, smColor, custClass, id: project?.id || Date.now() });
  };

  return (
    <div className="modal-overlay" onClick={e => e.target === e.currentTarget && onClose()}>
      <div className="modal">
        <div className="modal-header">
          <span className="modal-title">{project ? 'Edit Project' : 'Add New Project'}</span>
          <button className="modal-close" onClick={onClose}>×</button>
        </div>
        <div className="form-grid">
          <div className="form-group"><label>Project Code</label><input value={form.code} onChange={e=>set('code',e.target.value)} placeholder="PRJ-2024-XXXX"/></div>
          <div className="form-group"><label>AHPL Offer Date</label><input type="date" value={form.date} onChange={e=>set('date',e.target.value)}/></div>
          <div className="form-group full"><label>Description</label><input value={form.desc} onChange={e=>set('desc',e.target.value)} placeholder="Project description"/></div>
          <div className="form-group"><label>Status</label>
            <select value={form.status} onChange={e=>set('status',e.target.value)}>
              <option>Executed</option><option>Non Executed</option><option>Draft</option>
            </select>
          </div>
          <div className="form-group"><label>Currency</label>
            <select value={form.currency} onChange={e=>set('currency',e.target.value)}>
              <option>USD</option><option>EUR</option><option>GBP</option><option>INR</option>
            </select>
          </div>
          <div className="form-group"><label>Offer Value</label><input value={form.value} onChange={e=>set('value',e.target.value)} placeholder="$1,000,000"/></div>
          <div className="form-group"><label>Responsible SM</label><input value={form.sm} onChange={e=>set('sm',e.target.value)} placeholder="Full name"/></div>
          <div className="form-group"><label>Customer Status</label>
            <select value={form.custStatus} onChange={e=>set('custStatus',e.target.value)}>
              <option>AWAITING PO</option><option>REVISION REQ.</option><option>INTERNAL REVIEW</option><option>APPROVED</option>
            </select>
          </div>
        </div>
        <div className="modal-footer">
          <button className="btn-cancel" onClick={onClose}>Cancel</button>
          <button className="btn-save" onClick={handleSave}>Save Project</button>
        </div>
      </div>
    </div>
  );
};

// ── Main App ─────────────────────────────────────────────────
const App = () => {
  const [rows, setRows]           = useState(INITIAL_ROWS);
  const [page, setPage]           = useState(1);
  const [showModal, setShowModal] = useState(false);
  const [editRow, setEditRow]     = useState(null);
  const [toast, setToast]         = useState(null);
  const [filters, setFilters]     = useState({ customer:'', project:'', pkgType:'Standard Package', ref:'', date:'' });

  const PER_PAGE = 3;
  const totalPages = Math.ceil(rows.length / PER_PAGE);
  const pageRows   = rows.slice((page-1)*PER_PAGE, page*PER_PAGE);

  const showToast = (msg, type='success') => setToast({ msg, type });

  const saveRow = (row) => {
    if (editRow) {
      setRows(r => r.map(x => x.id === row.id ? row : x));
      showToast('Project updated successfully.');
    } else {
      setRows(r => [...r, row]);
      showToast('New project added!');
    }
    setShowModal(false); setEditRow(null);
  };

  const deleteRow = (id) => {
    if (confirm('Delete this project?')) {
      setRows(r => r.filter(x => x.id !== id));
      showToast('Project deleted.', 'error');
    }
  };

  const openEdit = (row) => { setEditRow(row); setShowModal(true); };

  const barData = [
    { label:'2018', val:1.8 }, { label:'2019', val:2.1 }, { label:'2020', val:1.5 },
    { label:'2021', val:2.4 }, { label:'2022', val:2.9 }, { label:'2023', val:3.1 },
    { label:'2024', val:3.1 }, { label:'2025', val:2.7 },
  ];

  return (
    <div>
      {/* TOP NAV */}
      <nav className="topnav">
        <span className="topnav-logo">ANDRITZ</span>
        <div className="topnav-right">
          <button className="icon-btn" title="Notifications"><BellIcon/></button>
          <button className="icon-btn" title="Help"><HelpIcon/></button>
          <div className="user-profile">
            <div className="avatar">MW</div>
            <span className="user-name">Marcus Weber</span>
            <ChevDown/>
          </div>
        </div>
      </nav>

      {/* PAGE HEADER */}
      <div className="page-header">
        <span className="page-title">Enquiry to Offer</span>
        <button className="date-picker-btn"><CalIcon/> Jan 2024 – Dec 2024 <ChevDown/></button>
        <div className="header-spacer"/>
        <button className="btn-reset" onClick={() => showToast('Filters reset.')}><ResetIcon/> Reset</button>
        <button className="btn-goback"><BackIcon/> Go Back</button>
      </div>

      {/* MAIN */}
      <div className="main-content">

        {/* KPI CARDS */}
        <div className="kpi-section">
          <div className="kpi-card">
            <span className="kpi-label">Total Offer Value</span>
            <span className="kpi-value">833.3M</span>
          </div>
          <div className="kpi-card">
            <span className="kpi-label">TUR Packages</span>
            <span className="kpi-value">103</span>
          </div>
          <div className="kpi-card">
            <span className="kpi-label">Direct_AT Packages</span>
            <span className="kpi-value">52</span>
          </div>
          <div className="kpi-card">
            <span className="kpi-label">Executed Projects</span>
            <span className="kpi-value">{rows.filter(r=>r.status==='Executed').length}</span>
          </div>
          <div className="kpi-card">
            <span className="kpi-label">Non Executed</span>
            <span className="kpi-value">{rows.filter(r=>r.status==='Non Executed').length}</span>
          </div>
          <div className="kpi-card highlight">
            <span className="kpi-label">Enquiry to Offer Conv.</span>
            <span className="kpi-value blue">3.10%</span>
          </div>
          <div className="conversion-widget">
            <div className="widget-header">
              <div>
                <div className="widget-title">Conversion Rate</div>
                <div className="widget-subtitle">Yearly Performance Trend</div>
              </div>
              <span className="kpi-badge">Official KPI</span>
            </div>
            <BarChart data={barData} activeIdx={6}/>
            <div className="widget-footer">
              <span className="widget-footer-label">Overall Conversion Rate</span>
              <span className="widget-footer-value">3.10%</span>
            </div>
          </div>
        </div>

        {/* FILTERS */}
        <div className="filters-panel">
          <div className="filter-icon-label"><FilterIcon/> Filters</div>
          <div className="filter-group">
            <span className="filter-label">Customer</span>
            <select className="filter-select" value={filters.customer} onChange={e=>setFilters(f=>({...f,customer:e.target.value}))}>
              <option value="">All Customers</option>
              <option>Siemens Energy</option>
              <option>ABB Group</option>
              <option>Voith Hydro</option>
            </select>
          </div>
          <div className="filter-group">
            <span className="filter-label">Project</span>
            <select className="filter-select" value={filters.project} onChange={e=>setFilters(f=>({...f,project:e.target.value}))}>
              <option value="">Select Project</option>
              {rows.map(r=><option key={r.id}>{r.code}</option>)}
            </select>
          </div>
          <div className="filter-group">
            <span className="filter-label">Package Type</span>
            <select className="filter-select" value={filters.pkgType} onChange={e=>setFilters(f=>({...f,pkgType:e.target.value}))}>
              <option>Standard Package</option>
              <option>TUR Package</option>
              <option>Direct AT</option>
            </select>
          </div>
          <div className="filter-group">
            <span className="filter-label">Client Enquiry Ref. No.</span>
            <div className="search-wrap">
              <input className="filter-input" placeholder="Search REF#" value={filters.ref} onChange={e=>setFilters(f=>({...f,ref:e.target.value}))}/>
              <span className="search-icon"><SearchIcon/></span>
            </div>
          </div>
          <div className="filter-group">
            <span className="filter-label">AHPL Offer Date</span>
            <input type="date" className="filter-date" value={filters.date} onChange={e=>setFilters(f=>({...f,date:e.target.value}))}/>
          </div>
          <div className="filter-spacer"/>
          <button className="btn-apply" onClick={()=>showToast('Filters applied.')}>Apply Filters</button>
        </div>

        {/* TABLE */}
        <div className="table-section">
          <div className="table-header">
            <div className="table-title-wrap">
              <div className="table-title">SSB Demand Tracking</div>
              <div className="table-subtitle">Managing engineering demand lifecycle</div>
            </div>
            <div className="table-actions">
              <button className="btn-add" onClick={()=>{setEditRow(null);setShowModal(true);}}><PlusIcon/> Add New</button>
              <button className="btn-secondary" onClick={()=>showToast('Bulk upload opened.')}><UploadIcon/> Bulk Upload</button>
              <button className="btn-secondary" onClick={()=>showToast('Template downloaded.')}><DownloadIcon/> Template</button>
            </div>
          </div>

          <table className="data-table">
            <thead>
              <tr>
                <th>Projects</th>
                <th>AHPL Offer Date</th>
                <th>Convert to Order</th>
                <th>Status</th>
                <th>Currency</th>
                <th>Offer Value</th>
                <th>Responsible SM</th>
                <th>Customer Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {pageRows.map(row => (
                <tr key={row.id}>
                  <td>
                    <div className="project-code" onClick={()=>openEdit(row)}>{row.code}</div>
                    <div className="project-desc">{row.desc}</div>
                  </td>
                  <td>{row.date}</td>
                  <td>
                    <button className="btn-convert" onClick={()=>showToast(`Converting ${row.code}…`)}>
                      <ConvertIcon/> Convert
                    </button>
                  </td>
                  <td><span className={`badge ${STATUS_BADGE[row.status] || 'badge-draft'}`}>{row.status}</span></td>
                  <td>{row.currency}</td>
                  <td style={{fontWeight:600}}>{row.value}</td>
                  <td>
                    <div className="sm-cell">
                      <div className="sm-avatar" style={{background:row.smColor}}>{row.smInit}</div>
                      {row.sm}
                    </div>
                  </td>
                  <td><span className={`cust-status ${row.custClass}`}>{row.custStatus}</span></td>
                  <td>
                    <div className="actions-cell">
                      <button className="action-icon" title="Edit" onClick={()=>openEdit(row)}><EditIcon/></button>
                      <button className="action-icon" title="Copy" onClick={()=>showToast('Copied!')}><CopyIcon/></button>
                      <button className="action-icon" title="Attach" onClick={()=>showToast('Attachment panel opened.')}><ClipIcon/></button>
                      <button className="action-icon del" title="Delete" onClick={()=>deleteRow(row.id)}><TrashIcon/></button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          <div className="table-footer">
            <span className="showing-text">Showing {(page-1)*PER_PAGE+1} to {Math.min(page*PER_PAGE,rows.length)} of {rows.length} entries</span>
            <div className="pagination">
              <button className="page-btn nav" onClick={()=>setPage(p=>Math.max(1,p-1))}>‹</button>
              {Array.from({length:totalPages},(_,i)=>i+1).map(n=>(
                <button key={n} className={`page-btn ${page===n?'active':''}`} onClick={()=>setPage(n)}>{n}</button>
              ))}
              <button className="page-btn nav" onClick={()=>setPage(p=>Math.min(totalPages,p+1))}>›</button>
            </div>
          </div>
        </div>
      </div>

      {showModal && <ProjectModal project={editRow} onClose={()=>{setShowModal(false);setEditRow(null);}} onSave={saveRow}/>}
      {toast && <Toast msg={toast.msg} type={toast.type} onDone={()=>setToast(null)}/>}
    </div>
  );
};

ReactDOM.createRoot(document.getElementById('root')).render(<App/>);
