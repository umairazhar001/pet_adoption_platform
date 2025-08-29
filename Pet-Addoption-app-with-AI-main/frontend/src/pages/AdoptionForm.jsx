import React, { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import axios from "axios";

const AdoptionForm = () => {
  const { state } = useLocation();
  const { pet } = state || {};
  const navigate = useNavigate();

  function handleNavigate(){
    navigate("/pets")
  }
  
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    address: '',
    residenceType: '',
    hasChildren: '',
    hasOtherPets: '',
    petExperience: '',
    adoptionReason: '',
    references: ''
  });
  
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  if (!pet) {
    return (
      <div className="text-center py-20">
        <h2 className="text-2xl font-bold text-red-500 mb-4">No Pet Selected</h2>
        <p className="mb-6">Please go back and select a pet to adopt.</p>
        <button 
          onClick={() => navigate('/')}
          className="bg-blue-500 text-white px-6 py-2 rounded hover:bg-blue-600"
        >
          Browse Available Pets
        </button>
      </div>
    );
  }

  const validateForm = () => {
    const newErrors = {};
    if (!formData.name.trim()) newErrors.name = 'Name is required';
    if (!formData.email.trim() || !/^\S+@\S+\.\S+$/.test(formData.email)) {
      newErrors.email = 'Valid email is required';
    }
    if (!formData.phone.trim()) newErrors.phone = 'Phone number is required';
    if (!formData.address.trim()) newErrors.address = 'Address is required';
    if (!formData.residenceType) newErrors.residenceType = 'Please select your residence type';
    if (!formData.petExperience.trim()) newErrors.petExperience = 'Please describe your experience';
    if (!formData.adoptionReason.trim()) newErrors.adoptionReason = 'Please explain why you want to adopt';
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validateForm()) return;
    
    setIsSubmitting(true);
    try {
      await axios.post('http://localhost:5000/api/adoptions', {
        petId: pet._id,
        userInfo: formData
      });
      navigate('/adoption-success', { state: { pet } });
    } catch (error) {
      console.error('Submission error:', error);
      alert('Submission failed. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 py-12 px-4 sm:px-6 lg:px-8 relative">

<button className="absolute right-10 px-4 py-1 border-2 rounded-lg font-bold bg-blue-500 text-white " onClick={handleNavigate}>Back</button>

      <div className="max-w-4xl mx-auto">
        <h1 className="text-3xl font-bold text-center text-gray-900 mb-8">
          Adoption Application for <span className="text-blue-600">{pet.petName}</span>
        </h1>
        
        <div className="bg-white shadow-lg rounded-lg overflow-hidden">
          <div className="md:flex">
            {/* Pet Information */}
            <div className="md:w-1/3 bg-gray-100 p-6">
              <h2 className="text-xl font-semibold mb-4">Pet Details</h2>
              <div className="mb-4">
                <img 
                  src={pet.imageUrl ? `http://localhost:5000${pet.imageUrl}` : '/placeholder-pet.jpg'} 
                  alt={pet.petName}
                  className="w-full h-48 object-cover rounded-lg"
                />
              </div>
              <div className="space-y-2 text-gray-700">
                <p><span className="font-medium">Name:</span> {pet.petName}</p>
                <p><span className="font-medium">Type:</span> {pet.petType}</p>
                <p><span className="font-medium">Age:</span> {pet.petAge} years</p>
                <p><span className="font-medium">Location:</span> {pet.location}</p>
              </div>
            </div>
            
            {/* Adoption Form */}
            <div className="md:w-2/3 p-6">
              <h2 className="text-xl font-semibold mb-4">Adoption Application</h2>
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Full Name *</label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    className={`w-full px-3 py-2 border rounded-md ${errors.name ? 'border-red-500' : 'border-gray-300'}`}
                  />
                  {errors.name && <p className="mt-1 text-sm text-red-600">{errors.name}</p>}
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Email *</label>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      className={`w-full px-3 py-2 border rounded-md ${errors.email ? 'border-red-500' : 'border-gray-300'}`}
                    />
                    {errors.email && <p className="mt-1 text-sm text-red-600">{errors.email}</p>}
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Phone *</label>
                    <input
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      className={`w-full px-3 py-2 border rounded-md ${errors.phone ? 'border-red-500' : 'border-gray-300'}`}
                    />
                    {errors.phone && <p className="mt-1 text-sm text-red-600">{errors.phone}</p>}
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Full Address *</label>
                  <textarea
                    name="address"
                    value={formData.address}
                    onChange={handleChange}
                    rows={2}
                    className={`w-full px-3 py-2 border rounded-md ${errors.address ? 'border-red-500' : 'border-gray-300'}`}
                  />
                  {errors.address && <p className="mt-1 text-sm text-red-600">{errors.address}</p>}
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Type of Residence *</label>
                  <select
                    name="residenceType"
                    value={formData.residenceType}
                    onChange={handleChange}
                    className={`w-full px-3 py-2 border rounded-md ${errors.residenceType ? 'border-red-500' : 'border-gray-300'}`}
                  >
                    <option value="">Select...</option>
                    <option value="house">House</option>
                    <option value="apartment">Apartment</option>
                    <option value="condo">Condo</option>
                    <option value="other">Other</option>
                  </select>
                  {errors.residenceType && <p className="mt-1 text-sm text-red-600">{errors.residenceType}</p>}
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Do you have children?</label>
                    <select
                      name="hasChildren"
                      value={formData.hasChildren}
                      onChange={handleChange}
                      className="w-full px-3 py-2 border border-gray-300 rounded-md"
                    >
                      <option value="">Select...</option>
                      <option value="yes">Yes</option>
                      <option value="no">No</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Do you have other pets?</label>
                    <select
                      name="hasOtherPets"
                      value={formData.hasOtherPets}
                      onChange={handleChange}
                      className="w-full px-3 py-2 border border-gray-300 rounded-md"
                    >
                      <option value="">Select...</option>
                      <option value="yes">Yes</option>
                      <option value="no">No</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Previous Pet Experience *</label>
                  <textarea
                    name="petExperience"
                    value={formData.petExperience}
                    onChange={handleChange}
                    rows={3}
                    className={`w-full px-3 py-2 border rounded-md ${errors.petExperience ? 'border-red-500' : 'border-gray-300'}`}
                    placeholder="Describe your experience with pets"
                  />
                  {errors.petExperience && <p className="mt-1 text-sm text-red-600">{errors.petExperience}</p>}
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Why do you want to adopt {pet.petName}? *</label>
                  <textarea
                    name="adoptionReason"
                    value={formData.adoptionReason}
                    onChange={handleChange}
                    rows={3}
                    className={`w-full px-3 py-2 border rounded-md ${errors.adoptionReason ? 'border-red-500' : 'border-gray-300'}`}
                  />
                  {errors.adoptionReason && <p className="mt-1 text-sm text-red-600">{errors.adoptionReason}</p>}
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">References</label>
                  <textarea
                    name="references"
                    value={formData.references}
                    onChange={handleChange}
                    rows={2}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md"
                    placeholder="Name and contact information of two references"
                  />
                </div>

                <div className="pt-4">
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className={`w-full bg-blue-600 hover:bg-blue-700 text-white font-medium py-3 px-4 rounded-md transition duration-300 ${isSubmitting ? 'opacity-70 cursor-not-allowed' : ''}`}
                  >
                    {isSubmitting ? 'Submitting...' : 'Submit Adoption Application'}
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdoptionForm;