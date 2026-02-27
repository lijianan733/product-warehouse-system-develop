Ext.define("CGP.compose.jobconfig.view.jobimpressionconfig.view.sheetconfig.store.ImpressionSheetTemplateConfig", {
    extend: 'Ext.data.Store',
    model: 'CGP.compose.jobconfig.view.jobimpressionconfig.view.sheetconfig.model.ImpressionSheetTemplateConfig',
    autoSync : true,
    pageSize:25,
    proxy : {
        type : 'memory'
    }
});
