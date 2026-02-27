/**
 * Created by nan on 2020/3/2.
 */
Ext.define('CGP.mmaterialprocess.mbom.view.preprocess.thumbnailconfig.store.ThumbnailConfigStore', {
    extend: 'Ext.data.Store',
    model: 'CGP.mmaterialprocess.mbom.view.preprocess.thumbnailconfig.model.ThumbnailConfigModel',
    requires: ['CGP.mmaterialprocess.mbom.view.preprocess.thumbnailconfig.model.ThumbnailConfigModel'],
    proxy: {
        type: 'uxrest',
        url: preApiPath + 'api/prepss/manager/thumbnailConfigs',
        reader: {
            type: 'json',
            root: 'data.content'
        }
    },
    params: null,
    constructor: function (config) {
        var me = this;
        if (config && config.params) {
            me.proxy.extraParams = config.params;
        }
        this.callParent(arguments);
    }
})
