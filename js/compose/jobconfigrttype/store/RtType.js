Ext.define('CGP.compose.jobconfigrttype.store.RtType', {
    extend: 'Ext.data.TreeStore',
    model: 'CGP.compose.jobconfigrttype.model.RtType',
    nodeParam: '_id',

    root: {
        _id: 'root',
        name: ''
    },
    //autoSync: true,
    //    expanded: true,

    constructor: function (config) {
        this.proxy = {
            type: 'treerest',
            url:composingPath + 'api/rtTypes/{id}/children',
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
