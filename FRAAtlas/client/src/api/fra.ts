import api from './api';

// Description: Get FRA dashboard statistics
// Endpoint: GET /api/fra/dashboard-stats
// Request: {}
// Response: { totalClaims: number, approvedClaims: number, pendingClaims: number, totalAssets: number, activeVillages: number, trends: { claims: number, approval: number } }
export const getDashboardStats = () => {
  // Mocking the response
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({
        totalClaims: 15420,
        approvedClaims: 12340,
        pendingClaims: 3080,
        totalAssets: 8750,
        activeVillages: 1250,
        trends: {
          claims: 12.5,
          approval: 8.3
        }
      });
    }, 500);
  });
  // Uncomment the below lines to make an actual API call
  // try {
  //   return await api.get('/api/fra/dashboard-stats');
  // } catch (error) {
  //   throw new Error(error?.response?.data?.error || error.message);
  // }
}

// Description: Get recent asset maps
// Endpoint: GET /api/fra/recent-maps
// Request: {}
// Response: { maps: Array<{ _id: string, name: string, createdAt: string, coverageArea: string, village: string }> }
export const getRecentMaps = () => {
  // Mocking the response
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({
        maps: [
          {
            _id: '1',
            name: 'Bastar District IFR Mapping',
            createdAt: '2024-01-15T10:30:00Z',
            coverageArea: '2,450 hectares',
            village: 'Kondagaon'
          },
          {
            _id: '2',
            name: 'Dantewada CFR Assets',
            createdAt: '2024-01-14T14:20:00Z',
            coverageArea: '1,890 hectares',
            village: 'Barsur'
          },
          {
            _id: '3',
            name: 'Kanker Water Bodies Survey',
            createdAt: '2024-01-13T09:15:00Z',
            coverageArea: '3,200 hectares',
            village: 'Narharpur'
          }
        ]
      });
    }, 500);
  });
  // Uncomment the below lines to make an actual API call
  // try {
  //   return await api.get('/api/fra/recent-maps');
  // } catch (error) {
  //   throw new Error(error?.response?.data?.error || error.message);
  // }
}

// Description: Get FRA claims data with filters
// Endpoint: GET /api/fra/claims
// Request: { state?: string, district?: string, village?: string, status?: string, page?: number, limit?: number }
// Response: { claims: Array<{ _id: string, villageName: string, state: string, district: string, ifrClaimed: number, ifrGranted: number, crCount: number, cfrCount: number, status: string, lastUpdated: string }>, total: number, page: number, totalPages: number }
export const getFRAClaims = (filters: any = {}) => {
  // Mocking the response
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({
        claims: [
          {
            _id: '1',
            villageName: 'Kondagaon',
            state: 'Chhattisgarh',
            district: 'Bastar',
            ifrClaimed: 450.5,
            ifrGranted: 420.3,
            crCount: 12,
            cfrCount: 3,
            status: 'approved',
            lastUpdated: '2024-01-15T10:30:00Z'
          },
          {
            _id: '2',
            villageName: 'Barsur',
            state: 'Chhattisgarh',
            district: 'Dantewada',
            ifrClaimed: 320.8,
            ifrGranted: 280.5,
            crCount: 8,
            cfrCount: 2,
            status: 'pending',
            lastUpdated: '2024-01-14T14:20:00Z'
          },
          {
            _id: '3',
            villageName: 'Narharpur',
            state: 'Chhattisgarh',
            district: 'Kanker',
            ifrClaimed: 680.2,
            ifrGranted: 650.1,
            crCount: 15,
            cfrCount: 4,
            status: 'approved',
            lastUpdated: '2024-01-13T09:15:00Z'
          }
        ],
        total: 150,
        page: 1,
        totalPages: 15
      });
    }, 500);
  });
  // Uncomment the below lines to make an actual API call
  // try {
  //   return await api.get('/api/fra/claims', { params: filters });
  // } catch (error) {
  //   throw new Error(error?.response?.data?.error || error.message);
  // }
}

// Description: Get map layers data
// Endpoint: GET /api/fra/map-layers
// Request: { state?: string, district?: string, village?: string }
// Response: { villages: Array<any>, ifrPolygons: Array<any>, crPolygons: Array<any>, cfrPolygons: Array<any>, assets: Array<any> }
export const getMapLayers = (filters: any = {}) => {
  // Mocking the response
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({
        villages: [
          {
            _id: '1',
            name: 'Kondagaon',
            coordinates: [20.7333, 81.3667],
            bounds: [[20.7200, 81.3500], [20.7466, 81.3834]],
            totalClaims: 15,
            approvedClaims: 12,
            pendingClaims: 3
          }
        ],
        ifrPolygons: [
          {
            _id: '1',
            villageId: '1',
            coordinates: [[[20.7250, 81.3550], [20.7300, 81.3550], [20.7300, 81.3600], [20.7250, 81.3600], [20.7250, 81.3550]]],
            area: 420.3,
            status: 'approved'
          }
        ],
        crPolygons: [],
        cfrPolygons: [],
        assets: [
          {
            _id: '1',
            type: 'farmland',
            coordinates: [20.7275, 81.3575],
            area: 50.2,
            village: 'Kondagaon'
          }
        ]
      });
    }, 500);
  });
  // Uncomment the below lines to make an actual API call
  // try {
  //   return await api.get('/api/fra/map-layers', { params: filters });
  // } catch (error) {
  //   throw new Error(error?.response?.data?.error || error.message);
  // }
}

// Description: Get DSS recommendations for a village
// Endpoint: GET /api/fra/dss-recommendations
// Request: { villageId: string }
// Response: { recommendations: Array<{ type: string, title: string, description: string, scheme: string, priority: string }> }
export const getDSSRecommendations = (villageId: string) => {
  // Mocking the response
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({
        recommendations: [
          {
            type: 'water',
            title: 'Water Infrastructure Development',
            description: 'Low water index detected in the area. Village is eligible for Jal Jeevan Mission borewell scheme.',
            scheme: 'Jal Jeevan Mission',
            priority: 'high'
          },
          {
            type: 'agriculture',
            title: 'Agricultural Support',
            description: 'High farmland area but low irrigation coverage. Eligible for PM-KISAN support and irrigation schemes.',
            scheme: 'PM-KISAN',
            priority: 'medium'
          },
          {
            type: 'employment',
            title: 'Employment Generation',
            description: 'High unemployment rate detected. MGNREGA work opportunities available for forest conservation.',
            scheme: 'MGNREGA',
            priority: 'medium'
          }
        ]
      });
    }, 500);
  });
  // Uncomment the below lines to make an actual API call
  // try {
  //   return await api.get('/api/fra/dss-recommendations', { params: { villageId } });
  // } catch (error) {
  //   throw new Error(error?.response?.data?.error || error.message);
  // }
}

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
        recordsProcessed: 150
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
}

// Description: Get all users for admin management
// Endpoint: GET /api/fra/users
// Request: {}
// Response: { users: Array<{ _id: string, name: string, email: string, role: string, organization: string, status: string, lastLogin: string }> }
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
            role: 'government_officer',
            organization: 'Forest Department',
            status: 'active',
            lastLogin: '2024-01-15T10:30:00Z'
          },
          {
            _id: '2',
            name: 'Jane Smith',
            email: 'jane@ngo.org',
            role: 'ngo',
            organization: 'Green Earth NGO',
            status: 'active',
            lastLogin: '2024-01-14T14:20:00Z'
          }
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
}