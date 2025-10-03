import api from './api';

export const reportService = {
    createReport: async (reportData) => {
        console.log('Creating report:', reportData);
        return await api.post('/reports', reportData);
    },

    getMyReports: async () => {
        return await api.get('/reports/my-reports');
    },

    getMyClasses: async () => {
        return await api.get('/reports/my-classes');
    }
};   