import React, { useState } from "react";
import axios from 'axios';
import postPet from "./images/postPet.png";

const PostPetSection = () => {
  
  const [formData, setFormData] = useState({
    petName: '',
    petAge: '',
    petType: '',
    location: '',
    email: '',
    phone: ''
  });
  const [petImage, setPetImage] = useState(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [successMessage, setSuccessMessage] = useState('');
  const [errorMessage, setErrorMessage] = useState('');


  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleImageChange = (e) => {
    if (e.target.files && e.target.files[0]) {
      setPetImage(e.target.files[0]);
    }
  };




  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setErrorMessage('');
    setSuccessMessage('');

    const data = new FormData();
    data.append('petName', formData.petName);
    data.append('petAge', formData.petAge);
    data.append('petType', formData.petType);
    data.append('location', formData.location);
    data.append('email', formData.email);
    data.append('phone', formData.phone);
    
    if (petImage) {
      data.append('petImage', petImage);
    } else {
      setErrorMessage('Please upload a pet image');
      setIsSubmitting(false);
      return;
    }

    try {
      const response = await axios.post('http://localhost:5000/api/pets', data, {
        headers: {
          'Content-Type': 'multipart/form-data'
        }
      });
      
      setSuccessMessage('Pet registered successfully!');
      // Reset form
      setFormData({
        petName: '',
        petAge: '',
        petType: '',
        location: '',
        email: '',
        phone: ''
      });
      setPetImage(null);
      document.getElementById('petImage').value = '';
    } catch (error) {
      console.error('Registration error:', error);
      setErrorMessage(
        error.response?.data?.error || 
        error.response?.data?.message || 
        'Failed to register pet. Please try again.'
      );
    } finally {
      setIsSubmitting(false);
    }


  };


  return (
    <section className="post-pet-section">
      <h2>Post a Pet for Adoption</h2>
      <img src={postPet} alt="Pet Looking for a Home" />

      {successMessage && <div className="alert alert-success">{successMessage}</div>}
      {errorMessage && <div className="alert alert-danger">{errorMessage}</div>}

      <form onSubmit={handleSubmit} encType="multipart/form-data">

        <div className="input-box">
          <label>Pet Name *</label>
          <input
            type="text"
            name="petName"
            value={formData.petName}
            onChange={handleChange}
            required
            maxLength="50"
          />
        </div>

        <div className="input-box">
          <label>Pet Age:</label>
          <input
          style={{border:"1px solid gray",paddingLeft:"85px", borderRadius:"5px"}}
            type="number"
            name="petAge"
            value={formData.petAge}
            onChange={handleChange}
            required
            min="0"
            max="50"
            step="0.1"
          
          />
        </div>

        <div className="input-box">
          <label>Pet Picture:</label>
          <label className="file-input-label">
          <input 
          style={{backgroundColor:"transparent"}}
            id="petImage"
            type="file"
            name="petImage"
            onChange={handleImageChange}
            accept="image/jpeg, image/png, image/gif"
            required
          />
          <small>Max size: 5MB (JPEG, PNG, GIF)</small>
          </label>
        </div>

        <div className="input-box">
          <label>Location *</label>
          <input
            type="text"
            name="location"
            value={formData.location}
            onChange={handleChange}
            required
            maxLength="100"
          />
        </div>

        <div className="filter-selection-service">
          <label>Pet Type:</label>
          <select
          name="petType"
          value={formData.petType}
          onChange={handleChange}
          required
          >
            <option value="">Select Pet Type</option>
            <option value="Dog">Dog</option>
            <option value="Cat">Cat</option>
            <option value="Rabbit">Rabbit</option>
            <option value="Bird">Bird</option>
            <option value="Fish">Fish</option>
            <option value="Other">Other</option>
          </select>
        </div>

        <div className="input-box">
          <h3>Justification for giving a pet</h3>
          <textarea
            rows="4"
          ></textarea>
        </div>

        <h3>Contact Information</h3>

        <div className="input-box">
          <label>Email:</label>
          <input
             type="email"
             name="email"
             value={formData.email}
             onChange={handleChange}
             required
          />
        </div>

        <div className="input-box">
          <label>Ph.No:</label>
          <input
         type="tel"
         name="phone"
         value={formData.phone}
         onChange={handleChange}
         required
         pattern="[\d\s\+-]{10,15}"
         title="10-15 digits, can include +, - or spaces"
          />
        </div>

        <button 
        className="cta-button"
        type="submit"
         disabled={isSubmitting}>
          {isSubmitting ? 'Registering...' : 'Register Pet'}
        </button>
  
      </form>
    </section>
  );
};

export default PostPetSection;
