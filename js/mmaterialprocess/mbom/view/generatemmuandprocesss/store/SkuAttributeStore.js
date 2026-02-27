/**
 * Created by nan on 2019/5/25.
 */
Ext.define('CGP.mmaterialprocess.mbom.view.generatemmuandprocesss.store.SkuAttributeStore', {
    extend: 'Ext.data.Store',
    model: 'CGP.mmaterialprocess.mbom.view.generatemmuandprocesss.model.SkuAttributeModel',
    autoLoad: true,
    proxy: {
        type: 'attribute_version_rest',
        url: adminPath + 'api/products/configurable/{id}/skuAttributes',
        reader: {
            type: 'json',
            root: 'data'
        }
    },
    constructor: function (config) {
        var configurableId = config.configurableId;
        this.proxy.url = adminPath + 'api/products/configurable/' + configurableId + '/skuAttributes';
        this.callParent(arguments);
    }
});
