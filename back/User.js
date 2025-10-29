const mongoose = require('mongoose')           

const UserSchema = new mongoose.Schema({       
/* name: String; completed: Boolean*/			
  name: {                                       
    type: String,                             
    required: [true, 'must provide name'],     
    trim: true,                                
    maxlength: [20, 'name can not be more than 20 characters'],   
  }, 
   email: {                                       
    type: String,                             
    required: [true, 'must provide email'],     
   
  },  
   password: {                                       
    type: String,                             
    required: [true, 'must provide password '],     
    trim: true,                                
    maxlength: [20, 'name can not be more than 20 characters'],   
  },                                             
  createdAt: {                                  
   type: Date,
   default: Date.now,
  },
})

module.exports = mongoose.model('users', UserSchema) 