import api from './api';

// Description: Get FRA dashboard statistics
// Endpoint: GET /api/fra/dashboard-stats
// Request: {}
// Response: { totalClaims: number, approvedClaims: number, pendingClaims: number, totalAssets: number, activeVillages: number, approvalRate: number }
export const getDashboardStats = () => {
  // Mocking the response
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({
        totalClaims: 15420,
        approvedClaims: 8950,
        pendingClaims: 6470,
        totalAssets: 3240,
        activeVillages: 1850,
        approvalRate: 58.1
      });
    }, 800);
  });
  // Uncomment the below lines to make an actual API call
  // try {
  //   return await api.get('/api/fra/dashboard-stats');
  // } catch (error) {
  //   throw new Error(error?.response?.data?.message || error.message);
  // }
};

// Description: Get recent activity for dashboard
// Endpoint: GET /api/fra/recent-activity
// Request: {}
// Response: { activities: Array<{ id: string, name: string, createdAt: string, coverageArea: string, type: string }> }
export const getRecentActivity = () => {
  // Mocking the response
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({
        activities: [
          {
            id: '1',
            name: 'Bastar District Asset Map',
            createdAt: '2024-01-15T10:30:00Z',
            coverageArea: '2,450 hectares',
            type: 'Asset Mapping'
          },
          {
            id: '2',
            name: 'Dantewada IFR Claims',
            createdAt: '2024-01-14T14:20:00Z',
            coverageArea: '1,850 hectares',
            type: 'IFR Claims'
          },
          {
            id: '3',
            name: 'Kanker CFR Analysis',
            createdAt: '2024-01-13T09:15:00Z',
            coverageArea: '3,200 hectares',
            type: 'CFR Analysis'
          },
          {
            id: '4',
            name: 'Sukma Village Boundaries',
            createdAt: '2024-01-12T16:45:00Z',
            coverageArea: '980 hectares',
            type: 'Boundary Mapping'
          }
        ]
      });
    }, 600);
  });
  // Uncomment the below lines to make an actual API call
  // try {
  //   return await api.get('/api/fra/recent-activity');
  // } catch (error) {
  //   throw new Error(error?.response?.data?.message || error.message);
  // }
};

// Description: Get village data for map
// Endpoint: GET /api/fra/villages
// Request: { state?: string, district?: string, tribalGroup?: string }
// Response: { villages: Array<{ id: string, name: string, state: string, district: string, coordinates: [number, number], ifrClaims: number, crClaims: number, cfrClaims: number, approvedClaims: number, pendingClaims: number, assets: object }> }
export const getVillages = (filters = {}) => {
  // Mocking the response
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({
        villages: [
          {
            id: '1',
            name: 'Baderajpur',
            state: 'Chhattisgarh',
            district: 'Bastar',
            coordinates: [19.0760, 81.2760],
            ifrClaims: 45,
            crClaims: 12,
            cfrClaims: 8,
            approvedClaims: 38,
            pendingClaims: 27,
            assets: {
              farmland: 120.5,
              forest: 89.2,
              waterBodies: 15.3,
              homesteads: 25.8
            }
          },
          {
            id: '2',
            name: 'Kondagaon',
            state: 'Chhattisgarh',
            district: 'Kondagaon',
            coordinates: [19.5918, 81.6615],
            ifrClaims: 32,
            crClaims: 18,
            cfrClaims: 5,
            approvedClaims: 28,
            pendingClaims: 27,
            assets: {
              farmland: 95.2,
              forest: 156.7,
              waterBodies: 8.9,
              homesteads: 18.4
            }
          }
        ]
      });
    }, 1000);
  });
  // Uncomment the below lines to make an actual API call
  // try {
  //   return await api.get('/api/fra/villages', { params: filters });
  // } catch (error) {
  //   throw new Error(error?.response?.data?.message || error.message);
  // }
};

// Description: Get filter options for dropdowns
// Endpoint: GET /api/fra/filter-options
// Request: {}
// Response: { states: Array<string>, districts: Array<string>, tribalGroups: Array<string> }
export const getFilterOptions = () => {
  // Mocking the response
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({
        states: ['Chhattisgarh', 'Jharkhand', 'Odisha', 'Madhya Pradesh', 'Maharashtra'],
        districts: ['Bastar', 'Dantewada', 'Kondagaon', 'Kanker', 'Sukma', 'Bijapur'],
        tribalGroups: ['Gond', 'Baiga', 'Korku', 'Bhil', 'Santhal', 'Munda']
      });
    }, 400);
  });
  // Uncomment the below lines to make an actual API call
  // try {
  //   return await api.get('/api/fra/filter-options');
  // } catch (error) {
  //   throw new Error(error?.response?.data?.message || error.message);
  // }
};

// Description: Get decision support recommendations
// Endpoint: POST /api/fra/recommendations
// Request: { villageId: string }
// Response: { recommendations: Array<{ id: string, title: string, description: string, scheme: string, priority: string }> }
export const getRecommendations = (villageId: string) => {
  // Mocking the response
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({
        recommendations: [
          {
            id: '1',
            title: 'Water Infrastructure Development',
            description: 'Low water index detected. Village eligible for Jal Jeevan Mission borewell scheme.',
            scheme: 'Jal Jeevan Mission',
            priority: 'High'
          },
          {
            id: '2',
            title: 'Agricultural Support',
            description: 'High farmland area with low irrigation. Recommend PM-KISAN support application.',
            scheme: 'PM-KISAN',
            priority: 'Medium'
          },
          {
            id: '3',
            title: 'Forest Conservation',
            description: 'Forest cover above threshold. Eligible for DAJGUA conservation funds.',
            scheme: 'DAJGUA',
            priority: 'Medium'
          }
        ]
      });
    }, 700);
  });
  // Uncomment the below lines to make an actual API call
  // try {
  //   return await api.post('/api/fra/recommendations', { villageId });
  // } catch (error) {
  //   throw new Error(error?.response?.data?.message || error.message);
  // }
};

// Description: Get reports data
// Endpoint: GET /api/fra/reports
// Request: { page?: number, limit?: number, search?: string, filters?: object }
// Response: { data: Array<object>, total: number, page: number, totalPages: number }
export const getReportsData = (params = {}) => {
  // Mocking the response
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({
        data: [
          {
            _id: '1',
            villageName: 'Baderajpur',
            state: 'Chhattisgarh',
            district: 'Bastar',
            ifrClaimed: 120.5,
            ifrGranted: 89.2,
            crCount: 12,
            cfrCount: 8,
            overallStatus: 'Approved',
            lastUpdated: '2024-01-15T10:30:00Z'
          },
          {
            _id: '2',
            villageName: 'Kondagaon',
            state: 'Chhattisgarh',
            district: 'Kondagaon',
            ifrClaimed: 95.2,
            ifrGranted: 67.8,
            crCount: 18,
            cfrCount: 5,
            overallStatus: 'Pending',
            lastUpdated: '2024-01-14T14:20:00Z'
          }
        ],
        total: 150,
        page: 1,
        totalPages: 6
      });
    }, 900);
  });
  // Uncomment the below lines to make an actual API call
  // try {
  //   return await api.get('/api/fra/reports', { params });
  // } catch (error) {
  //   throw new Error(error?.response?.data?.message || error.message);
  // }
};

// Description: Upload FRA data file
// Endpoint: POST /api/fra/upload-data
// Request: FormData with file
// Response: { success: boolean, message: string, uploadId: string }
export const uploadFRAData = (formData: FormData) => {
  // Mocking the response
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({
        success: true,
        message: 'FRA data uploaded successfully',
        uploadId: 'upload_' + Date.now()
      });
    }, 2000);
  });
  // Uncomment the below lines to make an actual API call
  // try {
  //   return await api.post('/api/fra/upload-data', formData, {
  //     headers: { 'Content-Type': 'multipart/form-data' }
  //   });
  // } catch (error) {
  //   throw new Error(error?.response?.data?.message || error.message);
  // }
};

// Description: Get users list for admin
// Endpoint: GET /api/fra/users
// Request: {}
// Response: { users: Array<{ _id: string, name: string, email: string, role: string, status: string, lastLogin: string }> }
export const getUsers = () => {
  // Mocking the response
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({
        users: [
          {
            _id: '1',
            name: 'John Doe',
            email: 'john@example.com',
            role: 'Government Officer',
            status: 'Active',
            lastLogin: '2024-01-15T10:30:00Z'
          },
          {
            _id: '2',
            name: 'Jane Smith',
            email: 'jane@ngo.org',
            role: 'NGO',
            status: 'Active',
            lastLogin: '2024-01-14T14:20:00Z'
          }
        ]
      });
    }, 600);
  });
  // Uncomment the below lines to make an actual API call
  // try {
  //   return await api.get('/api/fra/users');
  // } catch (error) {
  //   throw new Error(error?.response?.data?.message || error.message);
  // }
};