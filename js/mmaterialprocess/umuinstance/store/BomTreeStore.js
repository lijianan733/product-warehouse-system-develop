/**
 * Created by nan on 2020/3/18.
 */
Ext.define('CGP.mmaterialprocess.umuinstance.store.BomTreeStore', {
    extend: 'Ext.data.TreeStore',
    requires: ['CGP.mmaterialprocess.umuinstance.model.BomTreeModel'],
    model: 'CGP.mmaterialprocess.umuinstance.model.BomTreeModel',
    autoLoad: true,
    pageSize: 25,
    nodeParam: '_id',
    root: {
        _id: 'root',
        name: ''
    },
    proxy: {
        type: 'treerest',
        url: preApiPath + 'api/prepss/manager/umuInstances/umuId/competedTree/children?parentPath=/4813953',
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
