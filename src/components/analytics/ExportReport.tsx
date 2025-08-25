import { useState } from 'react';
import { Download, FileText, FileSpreadsheet, Check } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import Button from '../ui/Button';

interface ExportReportProps {
  contestId?: string;
  reportType: 'contest' | 'platform';
}

const ExportReport = ({ contestId, reportType }: ExportReportProps) => {
  const [showOptions, setShowOptions] = useState(false);
  const [exportSuccess, setExportSuccess] = useState<string | null>(null);
  
  // Handle export
  const handleExport = (format: 'csv' | 'excel' | 'pdf') => {
    // In a real implementation, this would call an API to generate the report
    // using the contestId for contest-specific reports
    const reportName = reportType === 'contest' && contestId 
      ? `contest_${contestId}_report.${format}` 
      : `platform_report.${format}`;
    
    // For now, we'll just simulate the export with a timeout
    
    setExportSuccess(`Exporting ${reportName}...`);
    
    setTimeout(() => {
      setExportSuccess(`${format.toUpperCase()} export complete!`);
      
      setTimeout(() => {
        setExportSuccess(null);
        setShowOptions(false);
      }, 2000);
    }, 1500);
  };
  
  return (
    <div className="relative">
      <Button
        onClick={() => setShowOptions(!showOptions)}
        variant="outline"
        className="flex items-center gap-2"
      >
        <Download size={16} />
        Export Report
      </Button>
      
      <AnimatePresence>
        {showOptions && !exportSuccess && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 10 }}
            className="absolute right-0 top-full mt-2 bg-white rounded-lg shadow-lg border border-gray-100 p-4 w-64 z-10"
          >
            <h3 className="text-sm font-medium text-gray-700 mb-3">Export Format</h3>
            
            <div className="space-y-2">
              <button
                onClick={() => handleExport('csv')}
                className="w-full flex items-center p-2 rounded-lg hover:bg-gray-50 transition-colors"
              >
                <FileText size={18} className="text-amber-500 mr-2" />
                <span className="text-sm text-gray-700">CSV File</span>
              </button>
              
              <button
                onClick={() => handleExport('excel')}
                className="w-full flex items-center p-2 rounded-lg hover:bg-gray-50 transition-colors"
              >
                <FileSpreadsheet size={18} className="text-green-500 mr-2" />
                <span className="text-sm text-gray-700">Excel Spreadsheet</span>
              </button>
              
              <button
                onClick={() => handleExport('pdf')}
                className="w-full flex items-center p-2 rounded-lg hover:bg-gray-50 transition-colors"
              >
                <FileText size={18} className="text-red-500 mr-2" />
                <span className="text-sm text-gray-700">PDF Report</span>
              </button>
            </div>
            
            <div className="mt-3 pt-3 border-t border-gray-100">
              <p className="text-xs text-gray-500">
                {reportType === 'contest' 
                  ? 'Export detailed analytics for this contest' 
                  : 'Export platform-wide analytics data'}
              </p>
            </div>
          </motion.div>
        )}
        
        {exportSuccess && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 10 }}
            className="absolute right-0 top-full mt-2 bg-white rounded-lg shadow-lg border border-gray-100 p-4 w-64 z-10"
          >
            <div className="flex items-center">
              <Check size={18} className="text-green-500 mr-2" />
              <p className="text-sm text-gray-700">{exportSuccess}</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default ExportReport;
