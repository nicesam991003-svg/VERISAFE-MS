// Mock Export Service
export const exportService = {
  async exportToPDF(type, data) {
    console.log(`Exporting ${type} to PDF with data:`, data);
    
    // Simulate generation time
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    // Return a mock URL
    return 'blob:http://localhost:5173/mock-pdf-url-1234';
  },

  async exportToExcel(type, data) {
    console.log(`Exporting ${type} to Excel with data:`, data);
    
    // Simulate generation time
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    // Return a mock URL
    return 'blob:http://localhost:5173/mock-excel-url-5678';
  }
};
