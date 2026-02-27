Ext.define("CGP.pcsparamsgroup.store.PCSParamGroupStore", {
    extend: 'Ext.data.Store',
    model: 'CGP.pcsparamsgroup.model.PCSParamGroupModel',
    proxy: {
        type: 'uxrest',
        url: adminPath + 'api/dynamicAttributeGroups',
        reader: {
            type: 'json',
            root: 'data.content'
        }
    },
    autoLoad: true
});
