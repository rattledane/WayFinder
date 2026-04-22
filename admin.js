document.addEventListener('DOMContentLoaded', () => {
    fetchReports();
    
    // Tab Switching
    document.getElementById('pendingTab').addEventListener('click', () => setStatus('Pending'));
    document.getElementById('activeTab').addEventListener('click', () => setStatus('Active'));
    
    // Search Functionality
    document.getElementById('adminSearchInput').addEventListener('input', filterTable);

    // Export Functionality
    const exportBtn = document.getElementById('exportBtn');
    if (exportBtn) {
        exportBtn.addEventListener('click', () => {
            window.location.href = 'backend/export_reports.php';
        });
    }
});

let currentStatus = 'Pending';
let allReports = [];
const adminTableBody = document.getElementById('adminTableBody');
const pendingCountDisplay = document.getElementById('pendingCount');
const showingCountDisplay = document.getElementById('showingCount');

async function setStatus(status) {
    currentStatus = status;
    updateTabStyles();
    fetchReports();
}

function updateTabStyles() {
    const pendingTab = document.getElementById('pendingTab');
    const activeTab = document.getElementById('activeTab');
    
    if (currentStatus === 'Pending') {
        pendingTab.className = "bg-surface-container-lowest text-on-surface font-semibold px-4 py-1.5 rounded shadow-sm";
        activeTab.className = "text-on-surface-variant px-4 py-1.5 rounded hover:bg-surface-container-highest transition-colors";
    } else {
        activeTab.className = "bg-surface-container-lowest text-on-surface font-semibold px-4 py-1.5 rounded shadow-sm";
        pendingTab.className = "text-on-surface-variant px-4 py-1.5 rounded hover:bg-surface-container-highest transition-colors";
    }
}

async function fetchReports() {
    try {
        adminTableBody.innerHTML = '<tr><td colspan="6" class="p-8 text-center text-on-surface-variant italic">Loading reports...</td></tr>';
        
        const response = await fetch(`backend/get_reports_by_status.php?status=${currentStatus}`);
        const data = await response.json();
        
        if (data.status === 'success') {
            allReports = data.data;
            renderTable(allReports);
            updateStats();
        } else {
            adminTableBody.innerHTML = `<tr><td colspan="6" class="p-8 text-center text-error">Error: ${data.message}</td></tr>`;
        }
    } catch (error) {
        console.error('Error fetching reports:', error);
        adminTableBody.innerHTML = '<tr><td colspan="6" class="p-8 text-center text-error">Failed to load reports.</td></tr>';
    }
}

async function updateStats() {
    try {
        const response = await fetch('backend/get_reports_by_status.php?status=all');
        const data = await response.json();
        
        if (data.status === 'success') {
            const reports = data.data;
            const activeCount = reports.filter(r => r.status === 'Active').length;
            const pendingCount = reports.filter(r => r.status === 'Pending').length;
            const resolvedCount = reports.filter(r => r.status === 'Resolved').length;

            if (document.getElementById('activeCount')) document.getElementById('activeCount').textContent = activeCount.toLocaleString();
            if (document.getElementById('pendingCount')) document.getElementById('pendingCount').textContent = pendingCount.toLocaleString();
            if (document.getElementById('resolvedCount')) document.getElementById('resolvedCount').textContent = resolvedCount.toLocaleString();
        }
    } catch (error) {
        console.error('Error updating stats:', error);
    }
}

function filterTable() {
    const query = document.getElementById('adminSearchInput').value.toLowerCase();
    const filtered = allReports.filter(report => {
        return (report.ticket_number || '').toLowerCase().includes(query) ||
               (report.item_name || '').toLowerCase().includes(query) ||
               (report.reporter_name || '').toLowerCase().includes(query);
    });
    renderTable(filtered);
}

function renderTable(reports) {
    adminTableBody.innerHTML = '';
    
    if (reports.length === 0) {
        adminTableBody.innerHTML = `<tr><td colspan="6" class="p-8 text-center text-on-surface-variant italic">No ${currentStatus.toLowerCase()} reports found.</td></tr>`;
        if (showingCountDisplay) showingCountDisplay.textContent = `Showing 0 entries`;
        return;
    }
    
    if (showingCountDisplay) showingCountDisplay.textContent = `Showing ${reports.length} entries`;

    reports.forEach(report => {
        const row = document.createElement('tr');
        row.className = "hover:bg-surface-container/30 transition-colors group";
        
        const itemImage = report.image_path ? `../${report.image_path}` : `https://via.placeholder.com/40/2c3e50/ffffff?text=${escapeHTML(report.item_name.charAt(0))}`;
        
        const actions = getActionButtons(report);
        const statusBadge = getStatusBadge(report.status);

        row.innerHTML = `
            <td class="p-4 font-mono text-on-surface-variant">#${escapeHTML(report.ticket_number)}</td>
            <td class="p-4">
                <div class="flex items-center gap-3">
                    <div class="w-10 h-10 rounded bg-surface-container border border-outline-variant/50 overflow-hidden flex-shrink-0 flex items-center justify-center">
                        <img src="${itemImage}" class="w-full h-full object-cover" alt="Item Image">
                    </div>
                    <div>
                        <div class="font-semibold">${escapeHTML(report.item_name)}</div>
                        <div class="text-xs text-on-surface-variant mt-0.5 px-2 py-0.5 bg-surface-container-high rounded inline-block">${escapeHTML(report.report_type)}</div>
                    </div>
                </div>
            </td>
            <td class="p-4">
                <div class="flex flex-col">
                    <span>${escapeHTML(report.reporter_name)}</span>
                </div>
            </td>
            <td class="p-4 text-on-surface-variant">${new Date(report.created_at).toLocaleDateString()}<br/><span class="text-xs">${new Date(report.created_at).toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}</span></td>
            <td class="p-4">
                ${statusBadge}
            </td>
            <td class="p-4 text-right">
                <div class="flex items-center justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                    ${actions}
                </div>
            </td>
        `;
        
        adminTableBody.appendChild(row);
    });
}

function getStatusBadge(status) {
    let colors = "bg-secondary-fixed text-on-secondary-fixed border-secondary-fixed-dim/50";
    if (status === 'Active') colors = "bg-primary-fixed text-on-primary-fixed border-primary-fixed-dim/50";
    if (status === 'Resolved') colors = "bg-success-container text-on-success-container border-success-outline/50";
    
    return `<span class="inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium ${colors} border">
                ${status}
            </span>`;
}

function getActionButtons(report) {
    if (report.status === 'Pending') {
        return `
            <button onclick="updateReportStatus(${report.id}, 'approve')" class="p-1.5 text-primary hover:bg-surface-container rounded-md transition-colors" title="Approve">
                <span class="material-symbols-outlined text-[18px]">check</span>
            </button>
            <button onclick="updateReportStatus(${report.id}, 'reject')" class="p-1.5 text-error hover:bg-surface-container rounded-md transition-colors" title="Reject">
                <span class="material-symbols-outlined text-[18px]">close</span>
            </button>
        `;
    } else if (report.status === 'Active') {
        return `
            <button onclick="updateReportStatus(${report.id}, 'resolve')" class="p-1.5 text-primary hover:bg-surface-container rounded-md transition-colors" title="Mark as Resolved">
                <span class="material-symbols-outlined text-[18px]">verified</span>
            </button>
        `;
    }
    return '';
}

async function updateReportStatus(id, action) {
    let actionText = action;
    if (action === 'approve') actionText = 'Approve';
    if (action === 'reject') actionText = 'Reject';
    if (action === 'resolve') actionText = 'Resolve (Mark as Done)';
    
    if (!confirm(`Are you sure you want to ${actionText} this report?`)) {
        return;
    }
    
    try {
        const response = await fetch(`backend/update_status.php?id=${id}&action=${action}`);
        const data = await response.json();
        
        if (data.status === 'success') {
            fetchReports();
        } else {
            alert(`Error: ${data.message}`);
        }
    } catch (error) {
        console.error('Error updating status:', error);
        alert('Failed to update the report status.');
    }
}

function escapeHTML(str) {
    if (!str) return '';
    const div = document.createElement('div');
    div.innerText = str;
    return div.innerHTML;
}
