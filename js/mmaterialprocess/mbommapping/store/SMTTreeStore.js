/**
 * Created by nan on 2019/4/29.
 */
Ext.define('CGP.mmaterialprocess.mbommapping.store.SMTTreeStore', {
    extend: 'Ext.data.TreeStore',
    model: 'CGP.mmaterialprocess.material.model.Material',
    nodeParam: '_id',

    root: {
        _id: 'root',
        name: ''
    },
    //autoSync: true,
    //    expanded: true,
    //autoLoad: true,
    constructor: function (config) {
        this.proxy = {
            extraParams: config.params,
            type: 'treerest',
            isRepeat: true,
            url: adminPath + 'api/materials/bomTree/{id}/children',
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
