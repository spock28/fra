import api from './api';

export interface Scheme {
  _id: string;
  name: string;
  budgetEstimate: number;
  revisedEstimate: number;
  description?: string;
  category?: string;
  status?: string;
}

// Description: Get all government schemes
// Endpoint: GET /api/schemes
// Request: { search?: string, sortBy?: string, sortOrder?: 'asc' | 'desc' }
// Response: { schemes: Array<Scheme> }
export const getSchemes = (params?: { search?: string; sortBy?: string; sortOrder?: 'asc' | 'desc' }) => {
  // Mocking the response
  return new Promise((resolve) => {
    setTimeout(() => {
      const schemes = [
        {
          _id: '1',
          name: 'Administrative Cost to States/UTs',
          budgetEstimate: 59.01,
          revisedEstimate: 0.000,
          description: 'Administrative costs allocated to States and Union Territories for tribal welfare programs',
          category: 'Administrative',
          status: 'Active'
        },
        {
          _id: '2',
          name: 'Aid to Voluntary Organizations working for the welfare of Scheduled Tribes',
          budgetEstimate: 175.00,
          revisedEstimate: 9.100,
          description: 'Financial assistance to NGOs and voluntary organizations working for tribal welfare',
          category: 'Aid',
          status: 'Active'
        },
        {
          _id: '3',
          name: 'Dharti Aaba Janjatiya Gram Utkarsh Abhiyan (DAJGUA)',
          budgetEstimate: 2000.00,
          revisedEstimate: 249.563,
          description: 'Comprehensive development program for tribal villages',
          category: 'Development',
          status: 'Active'
        },
        {
          _id: '4',
          name: 'Eklavya Model Residential Schools (EMRS)',
          budgetEstimate: 7088.60,
          revisedEstimate: 2015.630,
          description: 'Quality education through residential schools for tribal students',
          category: 'Education',
          status: 'Active'
        },
        {
          _id: '5',
          name: 'Grant to Assam Government under Clause A of the Second Provision to Article 275(1)',
          budgetEstimate: 0.01,
          revisedEstimate: 0.000,
          description: 'Special constitutional grant to Assam Government',
          category: 'Constitutional Grant',
          status: 'Active'
        },
        {
          _id: '6',
          name: 'Grants under proviso to Article 275(1) of the Constitution',
          budgetEstimate: 1541.47,
          revisedEstimate: 55.462,
          description: 'Constitutional grants for tribal area development',
          category: 'Constitutional Grant',
          status: 'Active'
        },
        {
          _id: '7',
          name: 'Monitoring, Evaluation, Survey, Social Audit (MESSA)',
          budgetEstimate: 25.00,
          revisedEstimate: 3.624,
          description: 'Monitoring and evaluation of tribal development programs',
          category: 'Monitoring',
          status: 'Active'
        },
        {
          _id: '8',
          name: 'National Fellowship and Scholarship for Higher Education of ST students',
          budgetEstimate: 0.02,
          revisedEstimate: 49.120,
          description: 'Fellowship and scholarship for higher education of tribal students',
          category: 'Education',
          status: 'Active'
        },
        {
          _id: '9',
          name: 'National Overseas Scholarship Scheme',
          budgetEstimate: 0.01,
          revisedEstimate: 0.045,
          description: 'Overseas education scholarships for tribal students',
          category: 'Education',
          status: 'Active'
        },
        {
          _id: '10',
          name: 'Post-Matric Scholarship for STs',
          budgetEstimate: 2462.68,
          revisedEstimate: 100.250,
          description: 'Post-matriculation scholarships for scheduled tribe students',
          category: 'Education',
          status: 'Active'
        },
        {
          _id: '11',
          name: 'Pradhan Mantri Adi Adarsh Gram Yojna (PMAAGY)',
          budgetEstimate: 335.97,
          revisedEstimate: 0.000,
          description: 'Model village development program for tribal areas',
          category: 'Development',
          status: 'Active'
        },
        {
          _id: '12',
          name: 'Pradhan Mantri Jan Jatiya Vikas Mission (PMJVM)',
          budgetEstimate: 380.40,
          revisedEstimate: 118.450,
          description: 'Comprehensive tribal development mission',
          category: 'Development',
          status: 'Active'
        },
        {
          _id: '13',
          name: 'Pradhan Mantri Janjati Adivasi Nyaya Maha Abhiyan (PM JANMAN)',
          budgetEstimate: 312.00,
          revisedEstimate: 94.102,
          description: 'Justice and development campaign for tribal communities',
          category: 'Development',
          status: 'Active'
        },
        {
          _id: '14',
          name: 'Pre-Matric Scholarship for STs',
          budgetEstimate: 313.79,
          revisedEstimate: 3.160,
          description: 'Pre-matriculation scholarships for scheduled tribe students',
          category: 'Education',
          status: 'Active'
        },
        {
          _id: '15',
          name: 'Support to Tribal Research Institute',
          budgetEstimate: 111.00,
          revisedEstimate: 4.500,
          description: 'Support for research institutes focusing on tribal studies',
          category: 'Research',
          status: 'Active'
        },
        {
          _id: '16',
          name: 'Tribal Research Information, Education, Communication and Events (TRI-ECE)',
          budgetEstimate: 27.00,
          revisedEstimate: 6.848,
          description: 'Information, education and communication programs for tribal communities',
          category: 'Research',
          status: 'Active'
        },
        {
          _id: '17',
          name: 'Venture Capital Fund for Scheduled Tribes',
          budgetEstimate: 0,
          revisedEstimate: 0,
          description: 'Venture capital funding for tribal entrepreneurs',
          category: 'Financial',
          status: 'Under Development'
        }
      ];

      let filteredSchemes = schemes;

      // Apply search filter
      if (params?.search) {
        filteredSchemes = filteredSchemes.filter(scheme =>
          scheme.name.toLowerCase().includes(params.search!.toLowerCase()) ||
          scheme.description?.toLowerCase().includes(params.search!.toLowerCase()) ||
          scheme.category?.toLowerCase().includes(params.search!.toLowerCase())
        );
      }

      // Apply sorting
      if (params?.sortBy) {
        filteredSchemes.sort((a, b) => {
          let aValue: any = a[params.sortBy as keyof Scheme];
          let bValue: any = b[params.sortBy as keyof Scheme];

          if (typeof aValue === 'string') {
            aValue = aValue.toLowerCase();
            bValue = bValue.toLowerCase();
          }

          if (params.sortOrder === 'desc') {
            return aValue < bValue ? 1 : -1;
          } else {
            return aValue > bValue ? 1 : -1;
          }
        });
      }

      resolve({ schemes: filteredSchemes });
    }, 500);
  });
  // Uncomment the below lines to make an actual API call
  // try {
  //   return await api.get('/api/schemes', { params });
  // } catch (error) {
  //   throw new Error(error?.response?.data?.error || error.message);
  // }
};

// Description: Get scheme details by ID
// Endpoint: GET /api/schemes/:id
// Request: { id: string }
// Response: { scheme: Scheme }
export const getSchemeById = (id: string) => {
  // Mocking the response
  return new Promise((resolve) => {
    setTimeout(() => {
      // This would normally fetch from the schemes array above
      resolve({
        scheme: {
          _id: id,
          name: 'Sample Scheme',
          budgetEstimate: 100.00,
          revisedEstimate: 50.00,
          description: 'Sample scheme description',
          category: 'Sample',
          status: 'Active'
        }
      });
    }, 300);
  });
  // Uncomment the below lines to make an actual API call
  // try {
  //   return await api.get(`/api/schemes/${id}`);
  // } catch (error) {
  //   throw new Error(error?.response?.data?.error || error.message);
  // }
};