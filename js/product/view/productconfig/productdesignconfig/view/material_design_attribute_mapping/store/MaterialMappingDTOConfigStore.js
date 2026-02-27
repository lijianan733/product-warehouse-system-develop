/**
 * Created by nan on 2020/4/3.
 */
Ext.define('CGP.product.view.productconfig.productdesignconfig.view.material_design_attribute_mapping.store.MaterialMappingDTOConfigStore', {
    extend: 'Ext.data.Store',
    model: 'CGP.product.view.productconfig.productdesignconfig.view.material_design_attribute_mapping.model.MaterialMappingDTOConfigModel',
    proxy: {
        type: 'uxrest',
        url: adminPath + 'api/materialMappingDTOConfigs',
        reader: {
            type: 'json',
            root: 'data.content'
        }
    },
    autoLoad: false,
    params: null,
    constructor: function (config) {
        var me = this;
        if (config && config.params) {
            me.proxy.extraParams = config.params;
        }
        me.callParent(arguments);
    }
})

