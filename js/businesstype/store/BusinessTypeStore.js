/**
 * Created by nan on 2020/4/27.
 */
Ext.define('CGP.businesstype.store.BusinessTypeStore', {
    extend: 'Ext.data.Store',
    requires: ['CGP.businesstype.model.BusinessTypeModel'],
    model: 'CGP.businesstype.model.BusinessTypeModel',
    autoLoad: true,
    constructor: function (config) {
        var me = this;
        me.proxy = {
            type: 'uxrest',
            url: adminPath + 'api/businessLibrary',
            reader: {
                type: 'json',
                root: 'data.content'
            }
        }
        if (config && config.params) {
            me.proxy.extraParams = config.params;
        }
        me.callParent(arguments);
    }
});
