Ext.define("CGP.multilanguage.model.ObjectMultilingualModel", {
    extend: 'Ext.data.Model',
    idProperty: '_id',
    fields: [
        {
            name: '_id',
            type: 'string',
            useNull: true
        },
        {
            name: 'attributeNames',
            type: 'array',
        }
    ],
    proxy: {
        type: 'uxrest',
        url: adminPath + 'api/objectMultilingConfigs',
        reader: {
            type: 'json',
            root: 'data'
        }
    }
});