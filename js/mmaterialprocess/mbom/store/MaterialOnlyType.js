Ext.define('CGP.mmaterialprocess.mbom.store.MaterialOnlyType', {
    extend: 'Ext.ux.data.store.UxTreeStore',
    model: 'CGP.mmaterialprocess.mbom.model.Material',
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
        url: mBomApiPath + 'api/eds/materials/{Id}/children',
        headers: {
            Authorization: 'Bearer ' + Ext.util.Cookies.get('token')
        }
        ,
        reader: {
            type: 'json',
            root:
                'data'
        }
        ,
        extraParams: {
            filter: Ext.JSON.encode([
                {
                    name: 'clazz',
                    type: 'string',
                    value: "com.qpp.qris.eds.domain.material.MMType"
                }
            ])
        }
    },
    params: null,
    constructor:

        function (config) {
            var me = this;
            this.callParent(arguments);
        }
})
