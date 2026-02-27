/**
 * Created by nan on 2019/5/5.
 */
Ext.define('CGP.mmaterialprocess.mbommapping.store.MaterialOnlyType', {
    extend: 'Ext.ux.data.store.UxTreeStore',
    model: 'CGP.mmaterialprocess.mbommapping.model.MaterialOnlyType',
    nodeParam: '_id',

    root: {
        _id: 'root',
        name: ''
    },
    //autoSync: true,
    //    expanded: true,
    autoLoad: true,
    proxy: {
        type: 'treerest',
        url: adminPath + 'api/materials/{id}/childNodes',
        headers: {
            Authorization: 'Bearer ' + Ext.util.Cookies.get('token')
        },
        extraParams: {
            filter: Ext.JSON.encode([
                {
                    name: 'clazz',
                    type: 'string',
                    value: "com.qpp.cgp.domain.bom.MaterialType"
                }
            ])
        },
        reader: {
            type: 'json',
            root: 'data'
        }
    },
    constructor: function (config) {
        var me = this;
        me.callParent(arguments);

    }
})
