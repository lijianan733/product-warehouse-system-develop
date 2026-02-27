//权限树的model
Ext.define('CGP.compose.jobconfig.view.jobimpressionconfig.view.sheetconfig.model.ImpressionSheetTemplateConfig', {
    extend: 'Ext.data.Model',
    fields: [
        {name: 'clazz', type: 'string', defaultValue: 'com.qpp.impression.domain.sheet.ImpressionSheetTemplateConfig'},
        {name: 'name', type: 'string'},
        {
            name: 'code', type: 'string', convert: function (v, record) {
                return record.data.name
            }
        },
        {name: 'type', type: 'string'},
        {name: 'sortOrder', type: 'int'},
        {name: 'contentSortOrderType', type: 'string'},
        {name: 'fillStrategy', type: 'string'},
        {name: 'emptyPlaceHolderFillStrategy', type: 'string'},
        {name: 'impressionSheetArea', type: 'number'},
        {name: 'machineNo', type: 'string'},
        {name: 'templateLayoutConfig', type: 'object'},
        //是否保留描述页位置
        {
            name: 'reserveDescriptionPagePlace',
            type: 'boolean',
            useNull: true,
        },
        //条件,分发时是否保留描述页位置为true时，有一个是否保存描述页,在两个配置中选出一个使用
        {

            name: 'condition',
            type: 'object',
        },
        {
            name: 'conditionDTO',
            type: 'object'
        }

    ]
});
