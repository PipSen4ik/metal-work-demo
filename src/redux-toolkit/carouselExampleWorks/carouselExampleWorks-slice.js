import {createSlice} from "@reduxjs/toolkit";

const initialState = {
    pages: {
        main: {
            currentSlideIndex: 0,
            amountSlides: 12
        }
    }
};

const carouselExampleWorksSlice = createSlice({
    name: "carouselExampleWorksSlice",
    initialState,
    reducers: {
        setSlideIndex: (state, action) => {
            state.pages[action.payload.page].currentSlideIndex = action.payload.slideIndex;
        },
        setAmountSlides: (state, action) => {
            state.pages[action.payload.page].amountSlides = action.payload.amountSlides;
        }
    }
})

const {reducer, actions} = carouselExampleWorksSlice;

export const {setSlideIndex, setAmountSlides} = actions;

export default reducer;