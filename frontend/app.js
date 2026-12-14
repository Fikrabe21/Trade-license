let currentAppData = null;

function switchRole(role, btn) {
    document.querySelectorAll('.role-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');

    document.querySelectorAll('.role-section').forEach(s => s.classList.remove('active'));
    document.getElementById(`section-${role}`).classList.add('active');

    if (currentAppData) {
        updateUI(currentAppData);
    }
}

document.getElementById('submitForm').addEventListener('submit', async (e) => {
    e.preventDefault();
    const formData = new FormData();
    const appId = document.getElementById('appId').value;
    const applicantName = document.getElementById('applicantName').value;

    formData.append('applicationId', appId);
    formData.append('applicantId', 'USR-77');
    formData.append('applicantName', applicantName);

    const files = document.getElementById('fileInput').files;
    for (let i = 0; i < files.length; i++) {
        formData.append('files', files[i]);
    }

    try {
        const response = await fetch('http://localhost:3000/trade-license/submit', {
            method: 'POST',
            body: formData
        });

        if (!response.ok) throw new Error('Submission failed');

        const data = await response.json();
        currentAppData = {
            applicationId: appId,
            applicantName: applicantName,
            ...data
        };
        updateUI(currentAppData);
        showNotification('Application Submitted successfully!');
    } catch (err) {
        showNotification('Submission failed. Check backend.', true);
    }
});

async function handleAction(type) {
    const appId = (currentAppData && currentAppData.applicationId) || document.getElementById('appId').value;
    if (!appId) return;

    let endpoint = '';
    switch (type) {
        case 'review': endpoint = `http://localhost:3000/trade-license/${appId}/review/accept`; break;
        case 'review-reject': endpoint = `http://localhost:3000/trade-license/${appId}/review/reject`; break;
        case 'approve': endpoint = `http://localhost:3000/trade-license/${appId}/approve`; break;
        case 'approve-reject': endpoint = `http://localhost:3000/trade-license/${appId}/approve/reject`; break;
    }

    try {
        const response = await fetch(endpoint, { method: 'POST' });
        if (!response.ok) throw new Error('Action failed');

        const data = await response.json();
        currentAppData = { ...currentAppData, ...data };
        updateUI(currentAppData);
        showNotification(`${type.toUpperCase()} successful!`);
    } catch (err) {
        showNotification(`${type} failed.`, true);
    }
}

function updateUI(data) {
    if (!data) return;

    const statusLabel = document.getElementById('currentStatus');
    statusLabel.innerText = data.status || 'None';
    statusLabel.className = `badge badge-${data.status.toLowerCase()}`;

    const reviewerContent = document.getElementById('reviewerContent');
    const reviewerActions = document.getElementById('reviewerActions');
    const approverContent = document.getElementById('approverContent');
    const approverActions = document.getElementById('approverActions');

    // REVIEWER LOGIC
    if (data.status === 'Pending') {
        let docHtml = '<div style="margin-top:15px; display:flex; flex-direction:column; gap:10px;">';
        if (data.documents && data.documents.length > 0) {
            data.documents.forEach((url, index) => {
                const fileName = url.split('/').pop();
                docHtml += `
                    <a href="http://localhost:3000${url}" target="_blank" class="file-item" style="text-decoration:none; display:flex; align-items:center; gap:10px; background:rgba(99, 102, 241, 0.1); padding:12px; border-radius:10px; color:#818cf8; border:1px solid rgba(129, 140, 248, 0.3);">
                        <i data-lucide="external-link"></i>
                        <div style="display:flex; flex-direction:column;">
                            <span style="font-weight:600; font-size:0.9rem;">Supporting Doc ${index + 1}</span>
                            <span style="font-size:0.75rem; opacity:0.7;">${fileName}</span>
                        </div>
                    </a>
                `;
            });
        } else {
            docHtml += '<p style="color:var(--text-secondary); font-style:italic;">No files uploaded.</p>';
        }
        docHtml += '</div>';

        reviewerContent.innerHTML = `
            <div style="background: rgba(255,255,255,0.05); padding: 1.5rem; border-radius: 12px; border: 1px solid var(--glass-border);">
                <p><strong>Applicant:</strong> ${data.applicantName || 'N/A'}</p>
                <p style="margin-top:10px;"><strong>Files for Inspection:</strong></p>
                ${docHtml}
            </div>
        `;
        reviewerActions.style.display = 'flex';
        lucide.createIcons();
    } else {
        reviewerActions.style.display = 'none';
        if (data.status === 'Reviewed' || data.status === 'Approved') {
            reviewerContent.innerHTML = '<p style="color: #10b981;">✅ Verification Complete</p>';
        } else if (data.status === 'Rejected') {
            reviewerContent.innerHTML = '<p style="color: #ef4444;">❌ Application Rejected</p>';
        } else {
            reviewerContent.innerHTML = '<p>No application pending review.</p>';
        }
    }

    // APPROVER LOGIC
    if (data.status === 'Reviewed') {
        approverContent.innerHTML = `
            <div style="background: rgba(255,255,255,0.05); padding: 1.5rem; border-radius: 12px; border: 1px solid var(--glass-border);">
                <p>Awaiting final sign-off for: <strong>${data.applicantName || 'Applicant'}</strong></p>
            </div>
        `;
        approverActions.style.display = 'flex';
    } else {
        approverActions.style.display = 'none';
        if (data.status === 'Approved') {
            approverContent.innerHTML = '<p style="color: #10b981; font-weight: bold;">✅ License Issued</p>';
        } else if (data.status === 'Rejected') {
            approverContent.innerHTML = '<p style="color: #ef4444;">❌ Application Rejected</p>';
        } else {
            approverContent.innerHTML = '<p>No applications ready for approval.</p>';
        }
    }

    // Update Workflow Visuals
    document.querySelectorAll('.workflow .step').forEach(step => {
        const stepNum = parseInt(step.getAttribute('data-step'));
        step.classList.remove('active', 'completed');
        if (stepNum < data.sequenceOrder) step.classList.add('completed');
        if (stepNum === data.sequenceOrder) step.classList.add('active');
        if (data.status === 'Rejected') step.classList.remove('active', 'completed');
    });

    // Update Audit Trail
    updateAuditTrail('draft', data.submittedAt);
    updateAuditTrail('review', data.reviewedAt);
    updateAuditTrail('approval', data.approvedAt);
}

function updateAuditTrail(phase, timestamp) {
    const item = document.getElementById(`audit-${phase}`);
    const timeLabel = document.getElementById(`time-${phase}`);
    if (timestamp) {
        item.classList.add('completed');
        timeLabel.innerText = new Date(timestamp).toLocaleString();
    }
}

function showNotification(msg, isError = false) {
    const n = document.getElementById('notification');
    n.innerText = msg;
    n.style.background = isError ? '#ef4444' : '#10b981';
    n.style.display = 'block';
    setTimeout(() => n.style.display = 'none', 3000);
}
