const mongoose = require('mongoose');
const Schema = mongoose.Schema;

const petSchema = new Schema({
  petName: {
    type: String,
    required: [true, 'Pet name is required'],
    trim: true
  },
  petAge: {
    type: String,
    required: [true, 'Pet age is required'],
  },
  petType: {
    type: String,
    required: [true, 'Pet type is required'],
    enum: ['dog', 'cat', 'rabbit', 'bird'],
    lowercase: true
  },
  location: {
    type: String,
    required: [true, 'Location is required'],
    trim: true
  },
  email: {
    type: String,
    required: [true, 'Email is required'],
    trim: true,
    lowercase: true,
    match: [/^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,3})+$/, 'Please fill a valid email address']
  },
  phone: {
    type: String,
    required: [true, 'Phone number is required'],
    trim: true,
    validate: {
      validator: function(v) {
        // Basic phone number validation - adjust for your needs
        return /\d{10,15}/.test(v);
      },
      message: props => `${props.value} is not a valid phone number!`
    }
  },
  imagePath: {
    type: String,
    required: [true, 'Pet image is required']
  },
  createdAt: {
    type: Date,
    default: Date.now
  },
  updatedAt: {
    type: Date,
    default: Date.now
  }
});

// Update the updatedAt field before saving
petSchema.pre('save', function(next) {
  this.updatedAt = Date.now();
  next();
});

const Petmodel = mongoose.model('Pet', petSchema);

module.exports = Petmodel;