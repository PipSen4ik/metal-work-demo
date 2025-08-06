import {createSlice} from "@reduxjs/toolkit";

const initialState = {
    pages: {
        equipment: {
            currentSlideIndex: 0,
            amountSlides: 4,
            leftButtonDom: null,
            rightButtonDom: null
        }
    }
};

const carouselInfoRangeOfEquipmentSlice = createSlice({
    name: "carouselInfoRangeOfEquipmentSlice",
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

const {reducer, actions} = carouselInfoRangeOfEquipmentSlice;

export const {setSlideIndex, setAmountSlides, setLeftButtonDom, setRightButtonDom} = actions;

export default reducer;