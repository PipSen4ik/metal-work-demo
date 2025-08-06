import React from 'react';
import {Provider} from "react-redux";

import store from "@/redux-toolkit/redux-store";
import Equipment from "@/components/pages/equipment/equipment";

const EquipmentContainer = () => {
    return <Provider store={store}>
        <Equipment/>
    </Provider>
}

export default EquipmentContainer;
