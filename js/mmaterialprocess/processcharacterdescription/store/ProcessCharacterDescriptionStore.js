/**
 * Created by nan on 2021/7/21
 */

Ext.define("CGP.mmaterialprocess.processcharacterdescription.store.ProcessCharacterDescriptionStore", {
    extend: 'Ext.data.Store',
    requires: ['CGP.mmaterialprocess.processcharacterdescription.model.ProcessCharacterDescriptionModel'],
    model: 'CGP.mmaterialprocess.processcharacterdescription.model.ProcessCharacterDescriptionModel',
    proxy: {
        type: 'uxrest',
        url: mBomApiPath + 'api/eds/management/processdescriptions/',
        reader: {
            type: 'json',
            root: 'data.content'
        }
    },
    autoLoad: true
});
