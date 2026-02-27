Ext.define('CGP.mmaterialprocess.mbom.view.bomtree.store.CompleteBom', {
    extend: 'Ext.data.TreeStore',
    model: 'CGP.mmaterialprocess.mbom.view.bomtree.model.CompleteBom',
    autoLoad: true,
    pageSize: 25,
    nodeParam: '_id',
    root: {
        _id: 'root',
        name: ''
    },
    proxy: {
        type: 'treerest',
        url: mBomApiPath + 'api/eds/mbiDecisions/{id}/children',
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
        if (config.params) {
            me.proxy.extraParams = config.params;
        }
        me.callParent(arguments);

    }
})
