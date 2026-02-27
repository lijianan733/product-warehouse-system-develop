/**
 * Created by nan on 2019/5/7.
 */
Ext.define('CGP.mmaterialprocess.mbommapping.store.RtAttributeTreeStore', {
    extend: 'Ext.data.TreeStore',
    requires: ['CGP.mmaterialprocess.mbommapping.model.RtAttributeTreeModel'],
    model: 'CGP.mmaterialprocess.mbommapping.model.RtAttributeTreeModel',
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
