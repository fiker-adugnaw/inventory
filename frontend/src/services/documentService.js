import api from './api';

export const documentService = {
    analyzeDocument: async (file) => {
        try {
            const formData = new FormData();
            formData.append('document', file);
            // const response = await api.post('/documents/analyze', formData);
            // return response.data;

            // Mocking for now since backend relies on AI component
            return new Promise((resolve) => {
                setTimeout(() => {
                    resolve({
                        fileName: file.name,
                        status: 'success',
                        documentType: 'Legal Document',
                        keyTerms: ['contract', 'agreement', 'terms'],
                        summary: `This is a simulated analysis of ${file.name}. It appears to be a legal document outlining terms and conditions.`
                    });
                }, 1500);
            });
        } catch (e) {
            return {
                fileName: file.name,
                status: 'failed',
                error: e.message
            };
        }
    }
};
