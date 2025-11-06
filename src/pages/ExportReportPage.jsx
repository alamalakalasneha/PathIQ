import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

function ExportReportPage() {
  const navigate = useNavigate();
  const [selectedReports, setSelectedReports] = useState([]);
  const [exportFormat, setExportFormat] = useState('pdf');
  const [isExporting, setIsExporting] = useState(false);

  const reportTypes = [
    { id: 'user-analytics', name: 'User Analytics Report', description: 'Comprehensive user behavior and engagement metrics' },
    { id: 'assessment-performance', name: 'Assessment Performance', description: 'Detailed analysis of assessment completion rates and scores' },
    { id: 'career-trends', name: 'Career Trends Report', description: 'Popular career paths and recommendation patterns' },
    { id: 'system-usage', name: 'System Usage Statistics', description: 'Platform usage metrics and performance data' }
  ];

  const handleReportToggle = (reportId) => {
    setSelectedReports(prev => 
      prev.includes(reportId) 
        ? prev.filter(id => id !== reportId)
        : [...prev, reportId]
    );
  };

  const handleExport = () => {
    setIsExporting(true);
    setTimeout(() => {
      setIsExporting(false);
      alert('Reports exported successfully!');
    }, 2000);
  };

  return (
    <div className="export-report-page">
      <div className="export-header">
        <button 
          className="back-btn hover-lift"
          onClick={() => navigate('/admin')}
        >
          <i className="fas fa-arrow-left"></i>
          Back to Dashboard
        </button>
        <h1>Export Reports</h1>
        <p>Generate and download comprehensive analytics reports</p>
      </div>

      <div className="export-content">
        <div className="report-selection">
          <h3>Select Reports to Export</h3>
          <div className="reports-grid">
            {reportTypes.map((report, index) => (
              <div 
                key={report.id} 
                className={`report-card stagger-item hover-lift ${selectedReports.includes(report.id) ? 'selected' : ''}`}
                onClick={() => handleReportToggle(report.id)}
              >
                <div className="report-checkbox">
                  <i className={`fas ${selectedReports.includes(report.id) ? 'fa-check-circle' : 'fa-circle'}`}></i>
                </div>
                <div className="report-info">
                  <h4>{report.name}</h4>
                  <p>{report.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="export-options">
          <div className="format-selection">
            <h3>Export Format</h3>
            <div className="format-options">
              <label className={`format-option ${exportFormat === 'pdf' ? 'selected' : ''}`}>
                <input 
                  type="radio" 
                  value="pdf" 
                  checked={exportFormat === 'pdf'}
                  onChange={(e) => setExportFormat(e.target.value)}
                />
                <i className="fas fa-file-pdf"></i>
                <span>PDF</span>
              </label>
              <label className={`format-option ${exportFormat === 'excel' ? 'selected' : ''}`}>
                <input 
                  type="radio" 
                  value="excel" 
                  checked={exportFormat === 'excel'}
                  onChange={(e) => setExportFormat(e.target.value)}
                />
                <i className="fas fa-file-excel"></i>
                <span>Excel</span>
              </label>
              <label className={`format-option ${exportFormat === 'csv' ? 'selected' : ''}`}>
                <input 
                  type="radio" 
                  value="csv" 
                  checked={exportFormat === 'csv'}
                  onChange={(e) => setExportFormat(e.target.value)}
                />
                <i className="fas fa-file-csv"></i>
                <span>CSV</span>
              </label>
            </div>
          </div>

          <div className="export-summary">
            <h3>Export Summary</h3>
            <div className="summary-card">
              <div className="summary-item">
                <span>Selected Reports:</span>
                <strong>{selectedReports.length}</strong>
              </div>
              <div className="summary-item">
                <span>Export Format:</span>
                <strong>{exportFormat.toUpperCase()}</strong>
              </div>
              <div className="summary-item">
                <span>Estimated Size:</span>
                <strong>{selectedReports.length * 2.5}MB</strong>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="export-actions">
        <button 
          className={`export-btn ${isExporting ? 'exporting' : ''}`}
          onClick={handleExport}
          disabled={selectedReports.length === 0 || isExporting}
        >
          {isExporting ? (
            <>
              <i className="fas fa-spinner fa-spin"></i>
              Exporting...
            </>
          ) : (
            <>
              <i className="fas fa-download"></i>
              Export Selected Reports
            </>
          )}
        </button>
      </div>
    </div>
  );
}

export default ExportReportPage;