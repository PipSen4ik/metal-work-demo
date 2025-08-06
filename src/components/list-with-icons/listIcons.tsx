import React from 'react';
import listIconsCss from "./listIconsCss.module.scss"

type propTypes = {
    listTitle: string,
    listItemsMain: Array<JSX.Element>,
    listItemsAdd: Array<JSX.Element>
}

const ListIcons: React.FC<propTypes> = ({listTitle, listItemsMain, listItemsAdd}) => {
    return <div className={listIconsCss.list}>
        <h3 className={listIconsCss.title}>{listTitle}</h3>
        {
            listItemsMain ?
                <div className={listIconsCss.listMain}>
                    <ul>
                        {listItemsMain}
                    </ul>
                </div>
                : null
        }
        {
            listItemsAdd ?
                <div className={listIconsCss.listAdd}>
                    <ul>
                        {listItemsAdd}
                    </ul>
                </div>
                : null
        }
    </div>
}

export default ListIcons;
