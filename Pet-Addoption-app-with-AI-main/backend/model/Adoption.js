const mongoose = require('mongoose');

const adoptionSchema = new mongoose.Schema({
  pet: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Pet',
    required: true
  },
  userInfo: {
    name: { type: String, required: true },
    email: { type: String, required: true },
    phone: { type: String, required: true },
    address: { type: String, required: true },
    residenceType: { type: String, required: true },
    hasChildren: String,
    hasOtherPets: String,
    petExperience: { type: String, required: true },
    adoptionReason: { type: String, required: true },
    references: String
  },
  status: {
    type: String,
    enum: ['pending', 'approved', 'rejected', 'completed'],
    default: 'pending'
  },
  dateSubmitted: {
    type: Date,
    default: Date.now
  },
  dateProcessed: Date,
  notes: String
});

module.exports = mongoose.model('Adoption', adoptionSchema);