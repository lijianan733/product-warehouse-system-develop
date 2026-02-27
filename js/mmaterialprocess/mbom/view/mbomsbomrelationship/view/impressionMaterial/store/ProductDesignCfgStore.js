Ext.define('CGP.mmaterialprocess.mbom.view.mbomsbomrelationship.view.impressionMaterial.store.ProductDesignCfgStore', {
    extend: 'Ext.data.Store',
    fields: [
        {
            name: 'id',
            type: 'int',
            useNull: true
        }, {
            name: 'bomType',
            type: 'string'
        }, {
            name: 'configVersion',
            type: 'string'
        }, {
            name: 'configValue',
            type: 'string'
        }, {
            name: 'status',
            type: 'int'
        }, {
            name: 'bomCompatibilities',
            type: 'array',
            serialize: function (value) {
                if (Ext.isEmpty(value)) {
                    return [];
                }
                return value;
            }

        }, {
            name: 'productConfigId',
            type: 'int'
        }, {
            name: 'mappingVersion',
            type: 'string'
        }],
    proxy: {
        type: 'uxrest',
        url: adminPath + 'api/productConfigDesigns',
        reader: {
            type: 'json',
            root: 'data.content'
        }
    },
    params: null,
    sorters: [{
        property: 'configVersion',
        direction: 'ASC'
    }],
    constructor: function (config) {
        var me = this;
        if (config.params) {
            me.proxy.extraParams = config.params;
        }
        me.callParent(arguments);
    },
    autoLoad: true
})
