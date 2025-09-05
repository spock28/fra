import api from './api';

// Description: Get FRA dashboard statistics
// Endpoint: GET /api/fra/dashboard-stats
// Request: {}
// Response: { totalClaims: number, approvedClaims: number, pendingClaims: number, totalAssets: number, recentActivity: Array<{id: string, type: string, description: string, date: string}> }
export const getDashboardStats = () => {
  // Mocking the response
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({
        totalClaims: 15420,
        approvedClaims: 8930,
        pendingClaims: 6490,
        totalAssets: 45230,
        recentActivity: [
          { id: '1', type: 'claim_approved', description: 'IFR claim approved for Village Khargone', date: '2024-01-15' },
          { id: '2', type: 'asset_mapped', description: 'New farmland assets mapped in District Dhar', date: '2024-01-14' },
          { id: '3', type: 'data_upload', description: 'CFR data uploaded for Madhya Pradesh', date: '2024-01-13' },
          { id: '4', type: 'user_registered', description: 'New NGO user registered', date: '2024-01-12' }
        ]
      });
    }, 500);
  });
  // Uncomment the below lines to make an actual API call
  // try {
  //   return await api.get('/api/fra/dashboard-stats');
  // } catch (error) {
  //   throw new Error(error?.response?.data?.error || error.message);
  // }
};

// Description: Get user's saved asset maps
// Endpoint: GET /api/fra/user-maps
// Request: {}
// Response: { maps: Array<{_id: string, name: string, region: string, createdAt: string, thumbnail: string}> }
export const getUserMaps = () => {
  // Mocking the response
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({
        maps: [
          { _id: '1', name: 'Khargone District Analysis', region: 'Madhya Pradesh', createdAt: '2024-01-10', thumbnail: '/api/placeholder/200/150' },
          { _id: '2', name: 'Dhar Forest Rights', region: 'Madhya Pradesh', createdAt: '2024-01-08', thumbnail: '/api/placeholder/200/150' },
          { _id: '3', name: 'Tribal Assets Mapping', region: 'Chhattisgarh', createdAt: '2024-01-05', thumbnail: '/api/placeholder/200/150' }
        ]
      });
    }, 500);
  });
  // Uncomment the below lines to make an actual API call
  // try {
  //   return await api.get('/api/fra/user-maps');
  // } catch (error) {
  //   throw new Error(error?.response?.data?.error || error.message);
  // }
};

// Description: Get FRA map layers data
// Endpoint: GET /api/fra/map-layers
// Request: { filters?: {state?: string, district?: string, village?: string, tribalGroup?: string} }
// Response: { villages: Array<any>, ifrPolygons: Array<any>, crPolygons: Array<any>, cfrPolygons: Array<any>, assets: Array<any> }
export const getMapLayers = (filters = {}) => {
  // Mocking the response
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({
        villages: [
          { _id: '1', name: 'Khargone', state: 'Madhya Pradesh', district: 'Khargone', coordinates: [22.7596, 76.1955], totalClaims: 45, approvedClaims: 32 },
          { _id: '2', name: 'Dhar', state: 'Madhya Pradesh', district: 'Dhar', coordinates: [22.5937, 75.3021], totalClaims: 38, approvedClaims: 28 },
          { _id: '3', name: 'Jhabua', state: 'Madhya Pradesh', district: 'Jhabua', coordinates: [22.7676, 74.5951], totalClaims: 52, approvedClaims: 41 }
        ],
        ifrPolygons: [
          { _id: '1', villageId: '1', area: 150.5, status: 'approved', coordinates: [[22.7596, 76.1955], [22.7606, 76.1965], [22.7586, 76.1975]] },
          { _id: '2', villageId: '2', area: 120.3, status: 'pending', coordinates: [[22.5937, 75.3021], [22.5947, 75.3031], [22.5927, 75.3041]] }
        ],
        crPolygons: [
          { _id: '1', villageId: '1', area: 85.2, status: 'approved', coordinates: [[22.7586, 76.1945], [22.7596, 76.1955], [22.7576, 76.1965]] }
        ],
        cfrPolygons: [
          { _id: '1', villageId: '3', area: 200.8, status: 'approved', coordinates: [[22.7676, 74.5951], [22.7686, 74.5961], [22.7666, 74.5971]] }
        ],
        assets: [
          { _id: '1', type: 'farmland', villageId: '1', coordinates: [22.7596, 76.1955], area: 25.5 },
          { _id: '2', type: 'forest', villageId: '2', coordinates: [22.5937, 75.3021], area: 45.2 },
          { _id: '3', type: 'pond', villageId: '3', coordinates: [22.7676, 74.5951], area: 5.8 }
        ]
      });
    }, 800);
  });
  // Uncomment the below lines to make an actual API call
  // try {
  //   return await api.get('/api/fra/map-layers', { params: { filters } });
  // } catch (error) {
  //   throw new Error(error?.response?.data?.error || error.message);
  // }
};

// Description: Get DSS recommendations for a village
// Endpoint: POST /api/fra/dss-recommendations
// Request: { villageId: string, villageData: any }
// Response: { recommendations: Array<{scheme: string, description: string, eligibility: string, confidence: number, learnMoreUrl: string}> }
export const getDSSRecommendations = (villageId: string, villageData: any) => {
  // Mocking the response
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({
        recommendations: [
          {
            scheme: 'PM-KISAN Scheme',
            description: 'Direct income support to farmer families',
            eligibility: 'Based on approved IFR claims and agricultural assets mapped in this village',
            confidence: 0.92,
            learnMoreUrl: 'https://pmkisan.gov.in'
          },
          {
            scheme: 'MGNREGA Employment',
            description: 'Guaranteed employment for rural households',
            eligibility: 'High tribal population and pending CFR claims indicate employment needs',
            confidence: 0.87,
            learnMoreUrl: 'https://nrega.nic.in'
          },
          {
            scheme: 'Forest Conservation Scheme',
            description: 'Support for community forest management',
            eligibility: 'Approved CFR claims and forest assets present in the area',
            confidence: 0.94,
            learnMoreUrl: 'https://moef.gov.in'
          }
        ]
      });
    }, 1200);
  });
  // Uncomment the below lines to make an actual API call
  // try {
  //   return await api.post('/api/fra/dss-recommendations', { villageId, villageData });
  // } catch (error) {
  //   throw new Error(error?.response?.data?.error || error.message);
  // }
};

// Description: Get FRA reports data with pagination
// Endpoint: GET /api/fra/reports
// Request: { page?: number, limit?: number, filters?: any }
// Response: { data: Array<any>, total: number, page: number, totalPages: number }
export const getFRAReports = (page = 1, limit = 10, filters = {}) => {
  // Mocking the response
  return new Promise((resolve) => {
    setTimeout(() => {
      const mockData = Array.from({ length: 50 }, (_, i) => ({
        _id: `village_${i + 1}`,
        villageName: `Village ${i + 1}`,
        state: i % 3 === 0 ? 'Madhya Pradesh' : i % 3 === 1 ? 'Chhattisgarh' : 'Odisha',
        district: `District ${Math.floor(i / 5) + 1}`,
        ifrClaimed: Math.floor(Math.random() * 100) + 10,
        ifrGranted: Math.floor(Math.random() * 80) + 5,
        crCount: Math.floor(Math.random() * 50) + 2,
        cfrCount: Math.floor(Math.random() * 30) + 1,
        status: i % 4 === 0 ? 'Approved' : i % 4 === 1 ? 'Pending' : i % 4 === 2 ? 'Under Review' : 'Rejected',
        lastUpdated: new Date(2024, 0, Math.floor(Math.random() * 30) + 1).toISOString().split('T')[0]
      }));

      const startIndex = (page - 1) * limit;
      const endIndex = startIndex + limit;
      const paginatedData = mockData.slice(startIndex, endIndex);

      resolve({
        data: paginatedData,
        total: mockData.length,
        page,
        totalPages: Math.ceil(mockData.length / limit)
      });
    }, 600);
  });
  // Uncomment the below lines to make an actual API call
  // try {
  //   return await api.get('/api/fra/reports', { params: { page, limit, ...filters } });
  // } catch (error) {
  //   throw new Error(error?.response?.data?.error || error.message);
  // }
};

// Description: Upload FRA data file
// Endpoint: POST /api/fra/upload-data
// Request: FormData with file
// Response: { success: boolean, message: string, recordsProcessed: number }
export const uploadFRAData = (formData: FormData) => {
  // Mocking the response
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({
        success: true,
        message: 'FRA data uploaded successfully',
        recordsProcessed: Math.floor(Math.random() * 1000) + 100
      });
    }, 2000);
  });
  // Uncomment the below lines to make an actual API call
  // try {
  //   return await api.post('/api/fra/upload-data', formData, {
  //     headers: { 'Content-Type': 'multipart/form-data' }
  //   });
  // } catch (error) {
  //   throw new Error(error?.response?.data?.error || error.message);
  // }
};

// Description: Get all users for admin management
// Endpoint: GET /api/fra/users
// Request: {}
// Response: { users: Array<{_id: string, name: string, email: string, role: string, status: string, lastLogin: string}> }
export const getUsers = () => {
  // Mocking the response
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({
        users: [
          { _id: '1', name: 'John Doe', email: 'john@example.com', role: 'Government Officer', status: 'Active', lastLogin: '2024-01-15' },
          { _id: '2', name: 'Jane Smith', email: 'jane@ngo.org', role: 'NGO', status: 'Active', lastLogin: '2024-01-14' },
          { _id: '3', name: 'Bob Wilson', email: 'bob@viewer.com', role: 'General Viewer', status: 'Pending', lastLogin: 'Never' },
          { _id: '4', name: 'Alice Brown', email: 'alice@public.com', role: 'Public User', status: 'Active', lastLogin: '2024-01-13' }
        ]
      });
    }, 500);
  });
  // Uncomment the below lines to make an actual API call
  // try {
  //   return await api.get('/api/fra/users');
  // } catch (error) {
  //   throw new Error(error?.response?.data?.error || error.message);
  // }
};

// Description: Update user role and status
// Endpoint: PUT /api/fra/users/:userId
// Request: { role?: string, status?: string }
// Response: { success: boolean, message: string }
export const updateUser = (userId: string, updates: { role?: string; status?: string }) => {
  // Mocking the response
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({
        success: true,
        message: 'User updated successfully'
      });
    }, 500);
  });
  // Uncomment the below lines to make an actual API call
  // try {
  //   return await api.put(`/api/fra/users/${userId}`, updates);
  // } catch (error) {
  //   throw new Error(error?.response?.data?.error || error.message);
  // }
};