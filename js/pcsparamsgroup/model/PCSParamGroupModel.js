Ext.define('CGP.pcsparamsgroup.model.PCSParamGroupModel', {
    extend: 'Ext.data.Model',
    idProperty: '_id',
    fields: [
        {
            name: '_id',
            type: 'string'
        },
        {
            name: 'clazz',
            type: 'string',
            defaultValue: 'com.qpp.cgp.domain.bom.dynamic.DynamicAttributeGroup',
        },
        //分组描述
        {
            name: 'description',
            type: 'string'
        },
        {
            name: 'name',
            type: 'string'
        },
        //分组里面的属性
        {
            name: 'attributes',
            type: 'array'
        },
        //分组属性的取值表达式需要的参数
        {
            name: 'parameters',
            type: 'array'
        },
    ],
    proxy: {
        type: 'uxrest',
        url: adminPath + 'api/dynamicAttributeGroups',
        reader: {
            type: 'json',
            root: 'data'
        }
    }
});
