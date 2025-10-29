const mongoose = require('mongoose')           

const ProductsSchema = new mongoose.Schema({       
/* name: String; completed: Boolean*/			
  name: {                                       
    type: String,                             
    required: [true, 'must provide name'],     
    trim: true,                                
    maxlength: [20, 'name can not be more than 20 characters'],   
  }, 
   specification: {                                       
    type: String,                             
    required: [true, 'must provide specification'], 
      maxlength: [250, 'info can not be more than 250 characters'],      
   
  },  
   cost: {                                       
    type: Number, 
    required: [true, 'must provide cost'],                              
                                    
  },                                             
 onStock: {                                  
    type: Boolean,
    default: false,
  },
    countItems: {                                  
    type: Number,
    required: [true, 'must provide countItems'],  
  },
    createdAt: {                                  
   type: Date,
   default: Date.now,
  },
})

module.exports = mongoose.model('products', ProductsSchema) 