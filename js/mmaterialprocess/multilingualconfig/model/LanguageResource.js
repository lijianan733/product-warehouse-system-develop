Ext.define("CGP.mmaterialprocess.multilingualconfig.model.LanguageResource", {
    extend: 'Ext.data.Model',
    idProperty: '_id',
    fields: [{
        name: '_id',
        type: 'string',
        useNull: true
    },
        {
            name: 'clazz',
            type: 'string',
            defaultValue: "com.qpp.qris.eds.domain.common.i18n.EntityMultilingualConfig"
        },
        'entityClass',
        {
            name: 'attributeNames',
            type: 'array',
        }],
    proxy: {
        type: 'uxrest',
        url: mBomApiPath + 'api/entityMultilingualConfigs',
        reader: {
            type: 'json',
            root: 'data'
        }
    }
});