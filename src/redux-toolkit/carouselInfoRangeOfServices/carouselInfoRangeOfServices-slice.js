import {createSlice} from "@reduxjs/toolkit";

const initialState = {
    pages: {
        main: {
            currentSlideIndex: 0,
            amountSlides: 7,
            leftButtonDom: null,
            rightButtonDom: null
        }
    }
};

const carouselInfoRangeOfServicesSlice = createSlice({
    name: "carouselInfoRangeOfServicesSlice",
    initialState,
    reducers: {
        setSlideIndex: (state, action) => {
            state.pages[action.payload.page].currentSlideIndex = action.payload.slideIndex;
        },
        setAmountSlides: (state, action) => {
            state.pages[action.payload.page].amountSlides = action.payload.amountSlides;
        },
        setLeftButtonDom: (state, action) => {
            state.pages[action.payload.page].leftButtonDom = action.payload.leftButtonDom;
        },
        setRightButtonDom: (state, action) => {
            state.pages[action.payload.page].rightButtonDom = action.payload.rightButtonDom;
        }
    }
})

const {reducer, actions} = carouselInfoRangeOfServicesSlice;

export const {setSlideIndex, setAmountSlides, setLeftButtonDom, setRightButtonDom} = actions;

export default reducer;