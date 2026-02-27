Ext.define('CGP.compose.pageconfigrtattribute.store.RtType', {
    extend: 'Ext.ux.data.store.UxTreeStore',
    nodeParam: '_id',
    model: 'CGP.compose.pageconfigrtattribute.model.RtType',
    pageSize: 25,
    root: {
        _id: 'root',
        name: ''
    },
    autoSync: false,
    //    expanded: true,
    autoLoad: true,
    proxy: {
        type: 'treerest',
        url: composingPath + 'api/pageConfigs/rtTypes/{rtTypeId}/children',
        headers: {
            Authorization: 'Bearer ' + Ext.util.Cookies.get('token')
        },
        reader: {
            type: 'json',
            root: 'data'
        }
    }
});
