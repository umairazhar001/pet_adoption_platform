import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

const PetOwnerDashboard = () => {
  const [adoptions, setAdoptions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const navigate = useNavigate();

    const handleStatusChange = async (adoptionId, newStatus) => {
    try {
      await axios.patch(`http://localhost:5000/api/adoptions/${adoptionId}`, {
        status: newStatus
      });
      
      // Update local state
      setAdoptions(adoptions.map(adoption => 
        adoption._id === adoptionId ? { ...adoption, status: newStatus } : adoption
      ));
    } catch (err) {
      console.error('Error updating status:', err);
      alert('Failed to update status');
    }
  };

  useEffect(() => {
    const fetchAdoptions = async () => {
      try {
        // In a real app, you would get the owner's email from auth context
        const ownerEmail = localStorage.getItem('userEmail'); // Example - get from auth
        
        if (!ownerEmail) {
          navigate('/login');
          return;
        }

        const response = await axios.get(
          `http://localhost:5000/api/adoptions/pet-owner/${encodeURIComponent(ownerEmail)}`
        );
        setAdoptions(response.data);
      } catch (err) {
        setError('Failed to load adoption applications');
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchAdoptions();
  }, [navigate]);

  if (loading) return <div className="text-center py-10">Loading...</div>;
  if (error) return <div className="text-center text-red-500 py-10">{error}</div>;

  return (
    <div className="min-h-screen bg-gray-50 py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-2xl font-bold text-gray-900 mb-8">Adoption Applications for Your Pets</h1>
        
        {adoptions.length === 0 ? (
          <div className="bg-white p-6 rounded-lg shadow">
            <p>No adoption applications received yet.</p>
          </div>
        ) : (
          <div className="space-y-6">
            {adoptions.map(adoption => (
              <div key={adoption._id} className="bg-white p-6 rounded-lg shadow">
                <div className="flex flex-col md:flex-row md:justify-between md:items-center mb-4">
                  <h2 className="text-xl font-semibold">
                    Application for {adoption.pet.petName}
                  </h2>
                  <span className={`px-3 py-1 rounded-full text-sm font-medium ${
                    adoption.status === 'pending' ? 'bg-yellow-100 text-yellow-800' :
                    adoption.status === 'approved' ? 'bg-green-100 text-green-800' :
                    'bg-red-100 text-red-800'
                  }`}>
                    {adoption.status.charAt(0).toUpperCase() + adoption.status.slice(1)}
                  </span>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-4">
                  <div>
                    <h3 className="font-medium text-gray-900 mb-2">Applicant Information</h3>
                    <div className="space-y-1 text-gray-600">
                      <p><span className="font-medium">Name:</span> {adoption.userInfo.name}</p>
                      <p><span className="font-medium">Email:</span> {adoption.userInfo.email}</p>
                      <p><span className="font-medium">Phone:</span> {adoption.userInfo.phone}</p>
                      <p><span className="font-medium">Address:</span> {adoption.userInfo.address}</p>
                      <p><span className="font-medium">Residence:</span> {adoption.userInfo.residenceType}</p>
                    </div>
                  </div>
                  
                  <div>
                    <h3 className="font-medium text-gray-900 mb-2">Pet Information</h3>
                    <div className="space-y-1 text-gray-600">
                      <p><span className="font-medium">Name:</span> {adoption.pet.petName}</p>
                      <p><span className="font-medium">Type:</span> {adoption.pet.petType}</p>
                      <p><span className="font-medium">Age:</span> {adoption.pet.petAge} years</p>
                    </div>
                  </div>
                </div>
                
                <div className="mb-4">
                  <h3 className="font-medium text-gray-900 mb-2">Adoption Details</h3>
                  <div className="space-y-2">
                    <p><span className="font-medium">Experience:</span> {adoption.userInfo.petExperience}</p>
                    <p><span className="font-medium">Reason:</span> {adoption.userInfo.adoptionReason}</p>
                    {adoption.userInfo.hasOtherPets && (
                      <p><span className="font-medium">Other Pets:</span> {adoption.userInfo.hasOtherPets}</p>
                    )}
                  </div>
                </div>
                
                <div className="flex space-x-3">
                  <button
                    onClick={() => handleStatusChange(adoption._id, 'approved')}
                    className="px-4 py-2 bg-green-600 text-white rounded hover:bg-green-700"
                  >
                    Approve
                  </button>
                  <button
                    onClick={() => handleStatusChange(adoption._id, 'rejected')}
                    className="px-4 py-2 bg-red-600 text-white rounded hover:bg-red-700"
                  >
                    Reject
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );


};

export default PetOwnerDashboard;