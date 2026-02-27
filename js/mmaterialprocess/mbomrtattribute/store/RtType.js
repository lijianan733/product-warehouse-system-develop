Ext.define('CGP.mmaterialprocess.mbomrtattribute.store.RtType', {
    extend: 'Ext.ux.data.store.UxTreeStore',
    model: 'CGP.mmaterialprocess.mbomrtattribute.model.RtType',
    nodeParam: '_id',
    pageSize: 25,
    root: {
        _id: 'root',
        name: ''
    },
    autoSync: true,
    //    expanded: true,

    constructor: function (config) {
        this.proxy = {
            type: 'treerest',
            url: mBomApiPath + 'api/rtTypes/{id}/children',
            headers: {
                Authorization: 'Bearer ' + Ext.util.Cookies.get('token')
            },
            reader: {
                type: 'json',
                root: 'data'
            }
        };

        this.callParent(arguments);

    }
})
