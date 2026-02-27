Ext.define('CGP.mmaterialprocess.technology.store.RtAttributeTree', {
    extend: 'Ext.data.TreeStore',
    model: 'CGP.mmaterialprocess.mbom.model.RtAttributeTree',
    nodeParam: '_id',
    //idProperty : 'code',

    root: {
        _id: 'root',
        name: ''
    },
    autoSync: false,
    //    expanded: true,
    autoLoad: false,
    constructor: function (config) {
        this.proxy = {
            type: 'treerest',
            url: mBomApiPath + 'api/rtTypes/{id}/rtAttributeDefs',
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
