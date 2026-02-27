/**
 * Created by admin on 2020/7/9.
 */
Ext.define('CGP.compose.jobconfig.view.jobimpressionconfig.view.sheetconfig.model.ImpressionSheetTemplateConfig',{
    extend: 'Ext.data.Model',
    fields: [
//        {name: 'id',type: 'int'},
        {name: 'template', type: 'string'},
        {name: 'layoutConfig', type: 'object'}
    ]
});
