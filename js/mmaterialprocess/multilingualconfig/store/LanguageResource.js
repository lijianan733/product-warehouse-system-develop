Ext.define("CGP.mmaterialprocess.multilingualconfig.store.LanguageResource",{
    extend : 'Ext.data.Store',
    model : "CGP.mmaterialprocess.multilingualconfig.model.LanguageResource",
    remoteSort: 'true',
    proxy: {
        type: 'uxrest',
        url: mBomApiPath + 'api/entityMultilingualConfigs',
        reader: {
            type: 'json',
            root: 'data.content'
        }
    },
    autoLoad: true
});