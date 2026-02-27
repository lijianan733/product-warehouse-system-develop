/**
 * Created by admin on 2020/7/9.
 */
Ext.define('CGP.compose.signature.store.SignatureStore', {
    extend: 'Ext.data.Store',
    autoLoad: true,
    requires: ['CGP.compose.signature.model.SignatureModel'],
    model: 'CGP.compose.signature.model.SignatureModel',
    proxy: {
        type: 'uxrest',
        url: composingPath + 'api/signatureTypeConfigs',
        reader: {
            type: 'json',
            root: 'data.content'
        }
    }
});
