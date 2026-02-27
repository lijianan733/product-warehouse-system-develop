Ext.define('CGP.mmaterialprocess.mbom.store.MaterialCategory', {
    extend: 'Ext.ux.data.store.UxTreeStore',
    nodeParam: '_id',
    model: 'CGP.mmaterialprocess.mbom.model.MaterialCategory',
    root: {
        _id: 'root',
        name: ''
    },
    //    expanded: true,
    autoLoad: true,
    pageSize: 25,
    autoSync: false,
    proxy: {
        type: 'treerest',
        url: mBomApiPath + 'api/eds/categories/{id}/children',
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
        me.callParent(arguments);
    }
});
