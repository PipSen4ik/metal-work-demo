import {configureStore} from "@reduxjs/toolkit";

import carouselInfoRangeOfServicesSlice
    from "@/redux-toolkit/carouselInfoRangeOfServices/carouselInfoRangeOfServices-slice";
import carouselInfoRangeOfEquipmentSlice
    from "@/redux-toolkit/carouselInfoRangeOfEquipment/carouselInfoRangeOfEquipment-slice";
import carouselExampleWorksSlice from "@/redux-toolkit/carouselExampleWorks/carouselExampleWorks-slice";

const store = configureStore({
    reducer: {
        carouselInfoRangeOfServicesReducer: carouselInfoRangeOfServicesSlice,
        carouselInfoRangeOfEquipmentReducer: carouselInfoRangeOfEquipmentSlice,
        carouselExampleWorksReducer: carouselExampleWorksSlice
    }
})

export type RootState = ReturnType<typeof store.getState>

export default store;