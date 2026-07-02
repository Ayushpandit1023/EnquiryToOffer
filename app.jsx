const { useState, useEffect, useMemo, useCallback } = React;

// ── Icons (inline SVG components) ──────────────────────────
const Icon = ({ d, size = 16 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none"
    stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d={d} />
  </svg>
);
const BellIcon    = () => <Icon d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9M13.73 21a2 2 0 0 1-3.46 0" />;
const HelpIcon    = () => <Icon d="M12 22c5.52 0 10-4.48 10-10S17.52 2 12 2 2 6.48 2 12s4.48 10 10 10zm0-6v-2m0-4h.01" />;
const ChevDown    = () => <Icon d="M6 9l6 6 6-6" size={14} />;
const CalIcon     = () => <Icon d="M8 2v4M16 2v4M3 10h18M5 4h14a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2z" size={14} />;
const ResetIcon   = () => <Icon d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8" size={14} />;
const BackIcon    = () => <Icon d="M19 12H5m7-7-7 7 7 7" size={14} />;
const FilterIcon  = () => <Icon d="M4 6h16M7 12h10M10 18h4" size={15} />;
const SearchIcon  = () => <Icon d="m21 21-4.35-4.35M17 11A6 6 0 1 1 5 11a6 6 0 0 1 12 0z" size={14} />;
const PlusIcon    = () => <Icon d="M12 5v14M5 12h14" size={14} />;
const UploadIcon  = () => <Icon d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M17 8l-5-5-5 5M12 3v12" size={14} />;
const DownloadIcon= () => <Icon d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M7 10l5 5 5-5M12 15V3" size={14} />;
const EditIcon    = () => <Icon d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7M18.5 2.5a2.12 2.12 0 0 1 3 3L12 15l-4 1 1-4Z" size={14} />;
const CopyIcon    = () => <Icon d="M8 17.929H6c-1.105 0-2-.912-2-2.036V5.036C4 3.91 4.895 3 6 3h8c1.105 0 2 .911 2 2.036v1.866m-6 .17h8c1.105 0 2 .91 2 2.035v10.857C20 21.09 19.105 22 18 22h-8c-1.105 0-2-.911-2-2.036V9.107c0-1.124.895-2.036 2-2.036z" size={14} />;
const ClipIcon    = () => <Icon d="M21.44 11.05l-9.19 9.19a6 6 0 0 1-8.49-8.49l8.57-8.57A4 4 0 1 1 18 8.84l-8.59 8.57a2 2 0 0 1-2.83-2.83l8.49-8.48" size={14} />;
const TrashIcon   = () => <Icon d="M3 6h18M8 6V4h8v2M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6" size={14} />;
const ConvertIcon = () => <Icon d="M8 3 4 7l4 4M4 7h16M16 21l4-4-4-4M20 17H4" size={12} />;
const InboxIcon   = () => <Icon d="M22 12h-6l-2 3h-4l-2-3H2M5 4h14l3 8v6a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2v-6l3-8z" size={28} />;

// ── Constants ────────────────────────────────────────────────
const CURRENCY_SYMBOL = { USD: '$', EUR: '€', GBP: '£', INR: '₹' };
const STATUS_OPTIONS = ['Executed', 'Not Executed', 'Draft'];
const CUST_STATUS_OPTIONS = ['Awaiting PO', 'Revision Requested', 'Internal Review', 'Approved'];
const CUST_STATUS_CLASS = {
  'Awaiting PO': 'cust-awaiting',
  'Revision Requested': 'cust-revision',
  'Internal Review': 'cust-internal',
  'Approved': 'cust-approved',
};
const STATUS_BADGE = {
  'Executed': 'badge-executed',
  'Not Executed': 'badge-non-exec',
  'Draft': 'badge-draft',
};
const AVATAR_COLORS = ['#1e6fb5', '#8e44ad', '#27ae60', '#e67e22', '#c0392b', '#16a085'];

// ── Helpers ──────────────────────────────────────────────────
const formatMoney = (amount, currency) => {
  if (amount === '' || amount == null || isNaN(Number(amount))) return '';
  const sym = CURRENCY_SYMBOL[currency] || '';
  return `${sym}${Number(amount).toLocaleString('en-US', { maximumFractionDigits: 0 })}`;
};

const formatDateForDisplay = (iso) => {
  if (!iso) return '';
  const d = new Date(iso);
  if (isNaN(d.getTime())) return iso;
  return d.toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' });
};

const initialsFrom = (name) => {
  if (!name) return '??';
  return name.trim().split(/\s+/).map(w => w[0]).join('').toUpperCase().slice(0, 2);
};

const colorFor = (seed) => {
  let hash = 0;
  for (let i = 0; i < seed.length; i++) hash = (hash * 31 + seed.charCodeAt(i)) & 0xffffffff;
  return AVATAR_COLORS[Math.abs(hash) % AVATAR_COLORS.length];
};

// ── Sample Data ──────────────────────────────────────────────
const INITIAL_ROWS = [
  { id: 1, code: 'PRJ-2024-X102', desc: 'Wind Turbine Assembly',      date: '2024-02-12', status: 'Executed',     currency: 'USD', amount: 1420000, sm: 'John Smith',   custStatus: 'Awaiting PO' },
  { id: 2, code: 'PRJ-2024-K449', desc: 'Solar Array Optimization',   date: '2024-03-28', status: 'Not Executed', currency: 'EUR', amount:  890000, sm: 'Maria Anders', custStatus: 'Revision Requested' },
  { id: 3, code: 'PRJ-2024-V912', desc: 'Hydro Plant Refurbishment',  date: '2024-05-05', status: 'Draft',        currency: 'USD', amount: 2100000, sm: 'Robert King',  custStatus: 'Internal Review' },
  { id: 4, code: 'PRJ-2024-A301', desc: 'Pulp Mill Automation',       date: '2024-07-18', status: 'Executed',     currency: 'EUR', amount: 3400000, sm: 'Sarah Chen',   custStatus: 'Approved' },
  { id: 5, code: 'PRJ-2024-B188', desc: 'Paper Machine Upgrade',      date: '2024-09-02', status: 'Not Executed', currency: 'USD', amount:  760000, sm: 'James Patel',  custStatus: 'Revision Requested' },
];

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
  }, [msg]);
  return <div className={`toast ${type}`} role="status" aria-live="polite">{msg}</div>;
};

// ── Confirm Dialog ───────────────────────────────────────────
const ConfirmDialog = ({ title, message, confirmLabel = 'Confirm', onConfirm, onCancel }) => (
  <div className="modal-overlay" onClick={e => e.target === e.currentTarget && onCancel()}>
    <div className="modal confirm-modal" role="alertdialog" aria-modal="true">
      <div className="modal-header">
        <span className="modal-title">{title}</span>
        <button className="modal-close" onClick={onCancel} aria-label="Close">×</button>
      </div>
      <p className="confirm-message">{message}</p>
      <div className="modal-footer">
        <button className="btn-cancel" onClick={onCancel}>Cancel</button>
        <button className="btn-danger" onClick={onConfirm}>{confirmLabel}</button>
      </div>
    </div>
  </div>
);

// ── Add/Edit Modal ───────────────────────────────────────────
const ProjectModal = ({ project, onClose, onSave }) => {
  const empty = { code: '', desc: '', date: '', status: 'Draft', currency: 'USD', amount: '', sm: '', custStatus: 'Awaiting PO' };
  const [form, setForm] = useState(project || empty);
  const [errors, setErrors] = useState({});
  const set = (k, v) => setForm(f => ({ ...f, [k]: v }));

  useEffect(() => {
    const onKey = (e) => { if (e.key === 'Escape') onClose(); };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onClose]);

  const validate = () => {
    const err = {};
    if (!form.code.trim()) err.code = 'Project code is required';
    if (!form.desc.trim()) err.desc = 'Description is required';
    if (!form.date) err.date = 'Offer date is required';
    if (!form.sm.trim()) err.sm = 'Sales Manager is required';
    if (form.amount === '' || isNaN(Number(form.amount)) || Number(form.amount) < 0) err.amount = 'Enter a valid amount';
    return err;
  };

  const handleSave = () => {
    const err = validate();
    setErrors(err);
    if (Object.keys(err).length) return;
    onSave({
      ...form,
      code: form.code.trim(),
      desc: form.desc.trim(),
      sm: form.sm.trim(),
      amount: Number(form.amount),
      id: project?.id || Date.now(),
    });
  };

  return (
    <div className="modal-overlay" onClick={e => e.target === e.currentTarget && onClose()}>
      <div className="modal" role="dialog" aria-modal="true" aria-labelledby="modal-title">
        <div className="modal-header">
          <span className="modal-title" id="modal-title">{project ? 'Edit Project' : 'Add New Project'}</span>
          <button className="modal-close" onClick={onClose} aria-label="Close">×</button>
        </div>
        <div className="form-grid">
          <div className="form-group">
            <label>Project Code</label>
            <input value={form.code} onChange={e => set('code', e.target.value)} placeholder="PRJ-2024-XXXX" aria-invalid={!!errors.code} />
            {errors.code && <span className="form-error">{errors.code}</span>}
          </div>
          <div className="form-group">
            <label>AHPL Offer Date</label>
            <input type="date" value={form.date} onChange={e => set('date', e.target.value)} aria-invalid={!!errors.date} />
            {errors.date && <span className="form-error">{errors.date}</span>}
          </div>
          <div className="form-group full">
            <label>Description</label>
            <input value={form.desc} onChange={e => set('desc', e.target.value)} placeholder="Short description of the project scope" aria-invalid={!!errors.desc} />
            {errors.desc && <span className="form-error">{errors.desc}</span>}
          </div>
          <div className="form-group">
            <label>Status</label>
            <select value={form.status} onChange={e => set('status', e.target.value)}>
              {STATUS_OPTIONS.map(s => <option key={s}>{s}</option>)}
            </select>
          </div>
          <div className="form-group">
            <label>Currency</label>
            <select value={form.currency} onChange={e => set('currency', e.target.value)}>
              <option>USD</option><option>EUR</option><option>GBP</option><option>INR</option>
            </select>
          </div>
          <div className="form-group">
            <label>Offer Value ({CURRENCY_SYMBOL[form.currency]})</label>
            <input type="number" min="0" step="1000" value={form.amount} onChange={e => set('amount', e.target.value)} placeholder="1000000" aria-invalid={!!errors.amount} />
            {errors.amount && <span className="form-error">{errors.amount}</span>}
          </div>
          <div className="form-group">
            <label>Sales Manager</label>
            <input value={form.sm} onChange={e => set('sm', e.target.value)} placeholder="Full name" aria-invalid={!!errors.sm} />
            {errors.sm && <span className="form-error">{errors.sm}</span>}
          </div>
          <div className="form-group">
            <label>Customer Status</label>
            <select value={form.custStatus} onChange={e => set('custStatus', e.target.value)}>
              {CUST_STATUS_OPTIONS.map(s => <option key={s}>{s}</option>)}
            </select>
          </div>
        </div>
        <div className="modal-footer">
          <button className="btn-cancel" onClick={onClose}>Cancel</button>
          <button className="btn-save" onClick={handleSave}>{project ? 'Update Project' : 'Save Project'}</button>
        </div>
      </div>
    </div>
  );
};

// ── Main App ─────────────────────────────────────────────────
const DEFAULT_FILTERS = { customer: '', project: '', pkgType: 'Standard Package', ref: '', date: '' };
const PER_PAGE = 5;

const App = () => {
  const [rows, setRows] = useState(INITIAL_ROWS);
  const [page, setPage] = useState(1);
  const [showModal, setShowModal] = useState(false);
  const [editRow, setEditRow] = useState(null);
  const [toast, setToast] = useState(null);
  const [filters, setFilters] = useState(DEFAULT_FILTERS);
  const [appliedFilters, setAppliedFilters] = useState(DEFAULT_FILTERS);
  const [confirmState, setConfirmState] = useState(null);

  const showToast = useCallback((msg, type = 'success') => setToast({ msg, type, key: Date.now() }), []);

  // Derived data ------------------------------------------------
  const filteredRows = useMemo(() => {
    const f = appliedFilters;
    return rows.filter(r => {
      if (f.project && r.code !== f.project) return false;
      if (f.ref && !r.code.toLowerCase().includes(f.ref.toLowerCase())) return false;
      if (f.date && r.date !== f.date) return false;
      return true;
    });
  }, [rows, appliedFilters]);

  const totalPages = Math.max(1, Math.ceil(filteredRows.length / PER_PAGE));
  const safePage = Math.min(page, totalPages);
  const pageRows = filteredRows.slice((safePage - 1) * PER_PAGE, safePage * PER_PAGE);

  const totalOfferUSD = useMemo(
    () => filteredRows.reduce((sum, r) => sum + (r.currency === 'USD' ? r.amount : r.amount * 0.9), 0),
    [filteredRows]
  );

  const executedCount = filteredRows.filter(r => r.status === 'Executed').length;
  const notExecutedCount = filteredRows.filter(r => r.status === 'Not Executed').length;
  const conversionRate = filteredRows.length ? (executedCount / filteredRows.length * 100).toFixed(1) : '0.0';

  // Handlers ----------------------------------------------------
  const saveRow = (row) => {
    if (editRow) {
      setRows(r => r.map(x => x.id === row.id ? row : x));
      showToast('Project updated successfully.');
    } else {
      setRows(r => [row, ...r]);
      showToast('New project added.');
    }
    setShowModal(false); setEditRow(null);
  };

  const requestDelete = (row) => {
    setConfirmState({
      title: 'Delete Project?',
      message: `This will permanently remove ${row.code} – "${row.desc}". This action cannot be undone.`,
      confirmLabel: 'Delete',
      onConfirm: () => {
        setRows(r => r.filter(x => x.id !== row.id));
        setConfirmState(null);
        showToast('Project deleted.', 'error');
      },
    });
  };

  const handleCopy = async (row) => {
    try {
      await navigator.clipboard.writeText(row.code);
      showToast(`Copied ${row.code} to clipboard.`);
    } catch {
      showToast('Copy failed – clipboard not available.', 'error');
    }
  };

  const handleApplyFilters = () => {
    setAppliedFilters(filters);
    setPage(1);
    showToast('Filters applied.');
  };

  const handleResetFilters = () => {
    setFilters(DEFAULT_FILTERS);
    setAppliedFilters(DEFAULT_FILTERS);
    setPage(1);
    showToast('Filters reset.');
  };

  const openEdit = (row) => { setEditRow(row); setShowModal(true); };

  // Chart data --------------------------------------------------
  const barData = [
    { label: '2018', val: 1.8 }, { label: '2019', val: 2.1 }, { label: '2020', val: 1.5 },
    { label: '2021', val: 2.4 }, { label: '2022', val: 2.9 }, { label: '2023', val: 3.1 },
    { label: '2024', val: 3.1 }, { label: '2025', val: 2.7 },
  ];

  return (
    <div>
      {/* TOP NAV */}
      <nav className="topnav">
        <span className="topnav-logo">ANDRITZ</span>
        <div className="topnav-right">
          <button className="icon-btn" title="Notifications" onClick={() => showToast('No new notifications.')} aria-label="Notifications"><BellIcon /></button>
          <button className="icon-btn" title="Help" onClick={() => showToast('Help centre coming soon.')} aria-label="Help"><HelpIcon /></button>
          <div className="user-profile" title="Signed in as Marcus Weber">
            <div className="avatar" aria-hidden="true">MW</div>
            <span className="user-name">Marcus Weber</span>
            <ChevDown />
          </div>
        </div>
      </nav>

      {/* PAGE HEADER */}
      <div className="page-header">
        <span className="page-title">Enquiry to Offer</span>
        <button className="date-picker-btn" onClick={() => showToast('Date range picker coming soon.')}>
          <CalIcon /> Jan 2024 – Dec 2024 <ChevDown />
        </button>
        <div className="header-spacer" />
        <button className="btn-reset" onClick={handleResetFilters}><ResetIcon /> Reset</button>
        <button className="btn-goback" onClick={() => window.history.length > 1 ? window.history.back() : showToast('No previous page in history.')}>
          <BackIcon /> Go Back
        </button>
      </div>

      {/* MAIN */}
      <div className="main-content">

        {/* KPI CARDS */}
        <div className="kpi-section">
          <div className="kpi-card">
            <span className="kpi-label">Total Offer Value</span>
            <span className="kpi-value">${(totalOfferUSD / 1_000_000).toFixed(1)}M</span>
          </div>
          <div className="kpi-card">
            <span className="kpi-label">TUR Packages</span>
            <span className="kpi-value">103</span>
          </div>
          <div className="kpi-card">
            <span className="kpi-label">Direct AT Packages</span>
            <span className="kpi-value">52</span>
          </div>
          <div className="kpi-card">
            <span className="kpi-label">Executed Projects</span>
            <span className="kpi-value">{executedCount}</span>
          </div>
          <div className="kpi-card">
            <span className="kpi-label">Not Executed</span>
            <span className="kpi-value">{notExecutedCount}</span>
          </div>
          <div className="kpi-card highlight">
            <span className="kpi-label">Enquiry → Offer Conversion</span>
            <span className="kpi-value blue">{conversionRate}%</span>
          </div>
          <div className="conversion-widget">
            <div className="widget-header">
              <div>
                <div className="widget-title">Conversion Rate</div>
                <div className="widget-subtitle">Yearly performance trend</div>
              </div>
              <span className="kpi-badge">Official KPI</span>
            </div>
            <BarChart data={barData} activeIdx={6} />
            <div className="widget-footer">
              <span className="widget-footer-label">Overall Conversion Rate</span>
              <span className="widget-footer-value">3.10%</span>
            </div>
          </div>
        </div>

        {/* FILTERS */}
        <div className="filters-panel">
          <div className="filter-icon-label"><FilterIcon /> Filters</div>
          <div className="filter-group">
            <span className="filter-label">Customer</span>
            <select className="filter-select" value={filters.customer} onChange={e => setFilters(f => ({ ...f, customer: e.target.value }))}>
              <option value="">All customers</option>
              <option>Siemens Energy</option>
              <option>ABB Group</option>
              <option>Voith Hydro</option>
            </select>
          </div>
          <div className="filter-group">
            <span className="filter-label">Project</span>
            <select className="filter-select" value={filters.project} onChange={e => setFilters(f => ({ ...f, project: e.target.value }))}>
              <option value="">All projects</option>
              {rows.map(r => <option key={r.id} value={r.code}>{r.code}</option>)}
            </select>
          </div>
          <div className="filter-group">
            <span className="filter-label">Package Type</span>
            <select className="filter-select" value={filters.pkgType} onChange={e => setFilters(f => ({ ...f, pkgType: e.target.value }))}>
              <option>Standard Package</option>
              <option>TUR Package</option>
              <option>Direct AT</option>
            </select>
          </div>
          <div className="filter-group">
            <span className="filter-label">Enquiry Reference No.</span>
            <div className="search-wrap">
              <input className="filter-input" placeholder="e.g. PRJ-2024" value={filters.ref} onChange={e => setFilters(f => ({ ...f, ref: e.target.value }))} />
              <span className="search-icon"><SearchIcon /></span>
            </div>
          </div>
          <div className="filter-group">
            <span className="filter-label">AHPL Offer Date</span>
            <input type="date" className="filter-date" value={filters.date} onChange={e => setFilters(f => ({ ...f, date: e.target.value }))} />
          </div>
          <div className="filter-spacer" />
          <button className="btn-apply" onClick={handleApplyFilters}>Apply Filters</button>
        </div>

        {/* TABLE */}
        <div className="table-section">
          <div className="table-header">
            <div className="table-title-wrap">
              <div className="table-title">Enquiries &amp; Offers</div>
              <div className="table-subtitle">Track every enquiry through to a signed offer</div>
            </div>
            <div className="table-actions">
              <button className="btn-add" onClick={() => { setEditRow(null); setShowModal(true); }}><PlusIcon /> Add New</button>
              <button className="btn-secondary" onClick={() => showToast('Bulk upload dialog coming soon.')}><UploadIcon /> Bulk Upload</button>
              <button className="btn-secondary" onClick={() => showToast('Template downloaded.')}><DownloadIcon /> Template</button>
            </div>
          </div>

          <div className="table-wrap">
            <table className="data-table">
              <thead>
                <tr>
                  <th>Project</th>
                  <th>AHPL Offer Date</th>
                  <th>Convert to Order</th>
                  <th>Status</th>
                  <th>Currency</th>
                  <th>Offer Value</th>
                  <th>Sales Manager</th>
                  <th>Customer Status</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {pageRows.length === 0 && (
                  <tr>
                    <td colSpan="9">
                      <div className="empty-state">
                        <InboxIcon />
                        <div className="empty-title">No projects to display</div>
                        <div className="empty-subtitle">Try adjusting the filters or add a new project.</div>
                      </div>
                    </td>
                  </tr>
                )}
                {pageRows.map(row => (
                  <tr key={row.id}>
                    <td>
                      <div className="project-code" onClick={() => openEdit(row)}>{row.code}</div>
                      <div className="project-desc">{row.desc}</div>
                    </td>
                    <td>{formatDateForDisplay(row.date)}</td>
                    <td>
                      <button className="btn-convert" onClick={() => showToast(`Converting ${row.code} to order…`)}>
                        <ConvertIcon /> Convert
                      </button>
                    </td>
                    <td><span className={`badge ${STATUS_BADGE[row.status] || 'badge-draft'}`}>{row.status}</span></td>
                    <td>{row.currency}</td>
                    <td style={{ fontWeight: 600 }}>{formatMoney(row.amount, row.currency)}</td>
                    <td>
                      <div className="sm-cell">
                        <div className="sm-avatar" style={{ background: colorFor(row.sm) }}>{initialsFrom(row.sm)}</div>
                        {row.sm}
                      </div>
                    </td>
                    <td><span className={`cust-status ${CUST_STATUS_CLASS[row.custStatus] || 'cust-awaiting'}`}>{row.custStatus}</span></td>
                    <td>
                      <div className="actions-cell">
                        <button className="action-icon" title="Edit" onClick={() => openEdit(row)}><EditIcon /></button>
                        <button className="action-icon" title="Copy project code" onClick={() => handleCopy(row)}><CopyIcon /></button>
                        <button className="action-icon" title="Attachments" onClick={() => showToast('Attachment panel coming soon.')}><ClipIcon /></button>
                        <button className="action-icon del" title="Delete" onClick={() => requestDelete(row)}><TrashIcon /></button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="table-footer">
            <span className="showing-text">
              {filteredRows.length === 0
                ? 'Showing 0 entries'
                : `Showing ${(safePage - 1) * PER_PAGE + 1}–${Math.min(safePage * PER_PAGE, filteredRows.length)} of ${filteredRows.length} entries`}
            </span>
            {totalPages > 1 && (
              <div className="pagination">
                <button className="page-btn nav" onClick={() => setPage(p => Math.max(1, p - 1))} disabled={safePage === 1} aria-label="Previous page">‹</button>
                {Array.from({ length: totalPages }, (_, i) => i + 1).map(n => (
                  <button key={n} className={`page-btn ${safePage === n ? 'active' : ''}`} onClick={() => setPage(n)}>{n}</button>
                ))}
                <button className="page-btn nav" onClick={() => setPage(p => Math.min(totalPages, p + 1))} disabled={safePage === totalPages} aria-label="Next page">›</button>
              </div>
            )}
          </div>
        </div>
      </div>

      {showModal && <ProjectModal project={editRow} onClose={() => { setShowModal(false); setEditRow(null); }} onSave={saveRow} />}
      {confirmState && <ConfirmDialog {...confirmState} onCancel={() => setConfirmState(null)} />}
      {toast && <Toast key={toast.key} msg={toast.msg} type={toast.type} onDone={() => setToast(null)} />}
    </div>
  );
};

ReactDOM.createRoot(document.getElementById('root')).render(<App />);
