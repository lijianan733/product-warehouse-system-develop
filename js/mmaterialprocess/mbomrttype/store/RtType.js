Ext.define('CGP.mmaterialprocess.mbomrttype.store.RtType', {
    extend: 'Ext.ux.data.store.UxTreeStore',
    model: 'CGP.mmaterialprocess.mbomrttype.model.RtType',
    nodeParam: '_id',
    pageSize: 25,
    root: {
        _id: 'root',
        name: ''
    },
    autoLoad: true,
    autoSync: false,
    proxy: {
        type: 'treerest',
        url: mBomApiPath + 'api/rtTypes/{rtTypeId}/children',
        headers: {
            Authorization: 'Bearer ' + Ext.util.Cookies.get('token')
        },
        reader: {
            type: 'json',
            root: 'data'
        }
    },
    params: null,
    constructor: function (config) {
        var me = this;
        if (config && config.params) {
            me.proxy.extraParams = config.params;
        }
        this.callParent(arguments);
    }
})