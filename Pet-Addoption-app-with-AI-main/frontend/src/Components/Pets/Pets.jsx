


import React, { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

const Pets = () => {
  const [pets, setPets] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    const fetchPets = async () => {
      try {
        const response = await axios.get('http://localhost:5000/api/pets');
        setPets(response.data);
        setError('');
      } catch (err) {
        console.error('Error fetching pets:', err);
        setError('Failed to load pets. Please try again later.');
      } finally {
        setLoading(false);
      }
    };

    fetchPets();
  }, []);

  const handleAdoptClick = (pet) => {
    navigate('/adoption-form', { state: { pet } });
  };

  if (loading) return (
    <div style={{ height: "100vh", display: "flex", justifyContent: "center" }} className="loading">
      <h3 style={{ fontSize: "45px" }} className="mx-auto">Loading pets...</h3>
    </div>
  );
  
  if (error) return <div className="error">{error}</div>;

  return (
    <div className="w-full min-h-screen bg-slate-100">
      <h2 className="text-2xl font-semibold font-serif mx-auto w-fit py-10 underline">Registered Pets</h2>
      
      {pets.length === 0 ? (
        <p>No pets registered yet.</p>
      ) : (
        <div className="pet-grid  flex flex-wrap gap-10 items-center justify-center p-10">
          {pets.map(pet => (
            <div 
              key={pet._id}
              className="w-[300px] rounded-xl overflow-hidden shadow-lg hover:shadow-xl transition-shadow duration-300 bg-white"
            >
              {/* Image Container */}
              <div className="relative aspect-square w-full overflow-hidden border-b-2">
                <img
                  src={pet.imageUrl ? `http://localhost:5000${pet.imageUrl}` : '/placeholder-pet.jpg'}
                  alt={pet.petName}
                  className="w-full h-full object-cover object-center hover:scale-105 transition-transform duration-500"
                  onError={(e) => {
                    e.target.src = '/placeholder-pet.jpg';
                  }}
                  loading="lazy"
                  decoding="async"
                />
                <span className="absolute top-2 right-2 bg-white/90 px-3 py-1 rounded-full text-sm font-semibold text-gray-800 shadow">
                  {pet.petType.charAt(0).toUpperCase() + pet.petType.slice(1)}
                </span>
              </div>
        
              {/* Pet Details */}
              <div className="p-5">
                <div className="flex justify-between items-start mb-2">
                  <h3 className="text-xl font-bold text-gray-900 truncate">{pet.petName}</h3>
                  <span className="bg-blue-100 text-blue-800 text-xs font-medium px-2.5 py-0.5 rounded-full">
                    {pet.petAge} years
                  </span>
                </div>
            
                <div className="space-y-3">
                  <div className="flex items-center">
                    <svg className="w-4 h-4 mr-2 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                    </svg>
                    <span className="text-gray-700">{pet.location}</span>
                  </div>
            
                  <div className="space-y-1">
                    <div className="flex items-center">
                      <svg className="w-4 h-4 mr-2 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                      </svg>
                      <span className="text-gray-700 truncate">{pet.email}</span>
                    </div>
                    <div className="flex items-center">
                      <svg className="w-4 h-4 mr-2 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                      </svg>
                      <span className="text-gray-700">{pet.phone}</span>
                    </div>
                  </div>
                </div>
            
                <button 
                  onClick={() => handleAdoptClick(pet)}
                  className="mt-4 w-full bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 text-white font-medium py-2 px-4 rounded-lg transition-all duration-300 shadow-md hover:shadow-lg"
                >
                  Interested in Adopting
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Pets;