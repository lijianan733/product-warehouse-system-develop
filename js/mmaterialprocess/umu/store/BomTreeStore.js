/**
 * Created by nan on 2020/3/18.
 */
Ext.define('CGP.mmaterialprocess.umu.store.BomTreeStore', {
    extend: 'Ext.data.TreeStore',
    requires: ['CGP.mmaterialprocess.umu.model.BomTreeModel'],
    model: 'CGP.mmaterialprocess.umu.model.BomTreeModel',
    autoLoad: true,
    pageSize: 25,
    nodeParam: '_id',
    root: {
        _id: 'root',
        name: ''
    },
    proxy: {
        type: 'treerest',
        url: preApiPath + 'api/prepss/manager/umus/umuId/competedTree/children?parentPath=/4813953',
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
