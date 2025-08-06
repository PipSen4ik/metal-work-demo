import React from 'react';
import {Provider} from "react-redux";

import store from "@/redux-toolkit/redux-store";
import Main from "@/components/pages/main/main";

const MainContainer = () => {
    return <Provider store={store}>
        <Main/>
    </Provider>
}

export default MainContainer;
