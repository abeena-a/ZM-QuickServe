import { createSlice } from '@reduxjs/toolkit'

const initialState =[
    {
        id:1, 
        serviceName : "Landscaping",
        price : 10000
    },

    {
        id:2, 
        serviceName : "Interior Designing",
        price : 20000
    },

    {
        id:3, 
        serviceName : "Plumbing",
        price : 10000
    },
]

export const serviceSlice = createSlice({
  name: 'services',
  initialState ,
  reducers: {
    addService: (state, action) => {

      state.push(action.payload);
    },
    editService: (state,action) => {
        const {id, serviceName, price} = action.payload;
        const service = state.find((s)=> s.id===id)
        if(service){
            service.name= serviceName;
            service.price= price; 
        }
    },
    deleteService: (state, action) => {
      return state.filter((s) => s.id !== action.payload);
    }
  }
})

// Action creators are generated for each case reducer function
export const { addService, editService, deleteService } = serviceSlice.actions;
export default serviceSlice.reducer;