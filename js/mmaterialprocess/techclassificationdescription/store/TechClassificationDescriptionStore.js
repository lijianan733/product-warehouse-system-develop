/**
 * Created by nan on 2019/4/29.
 */
Ext.define('CGP.mmaterialprocess.techclassificationdescription.store.TechClassificationDescriptionStore', {
    extend: 'Ext.data.Store',
    model: 'CGP.mmaterialprocess.techclassificationdescription.model.TechClassificationDescriptionModel',
    proxy: {
        type: 'uxrest',
        url: mBomApiPath + 'api/eds/techclassificationdescription',
        reader: {
            type: 'json',
            root: 'data.content'
        }
    },
    constructor: function (config) {
        var me = this;
        if (config && config.params) {
            me.proxy.extraParams = config.params;
        }
        me.callParent(arguments);
    }
})
