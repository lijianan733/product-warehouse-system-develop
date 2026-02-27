Ext.define('Ext.ux.resource.SourceUrl', {
    extend: 'Ext.data.Store',
    idProperty: 'id',
    fields: [
        {name: 'id', type: 'int'},
        'name',
        'adminPath',
        'projectThumbServer',
        'imageServer',
        'title',
        'source'
    ],
    proxy: {
        type: 'rest',
        url: adminPath + "common/servers",
        reader: {
            root: 'data',
            type: 'json'
        }
    },
    autoLoad:true
})
