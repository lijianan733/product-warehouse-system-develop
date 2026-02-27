Ext.define("CGP.pagecontentschemav3.view.canvasv2.store.Canvas", {
    extend: 'Ext.data.Store',
    model: 'CGP.pagecontentschemav3.view.canvasv2.model.Canvas',
    autoSync: false,
    autoLoad: true,
    proxy: {
        type: 'uxrest',
        url: adminPath + 'api/pageContentSchemas/{pageContentSchemaId}/canvases',
        reader: {
            type: 'json',
            root: 'data'
        }
    },
    constructor: function (config) {
        var me = this;
        if (config && config.pageContentSchemaId) {
            me.proxy.url = adminPath + 'api/pageContentSchemas/' + config.pageContentSchemaId + '/canvases';
        }
        me.callParent(arguments);
    }
});
