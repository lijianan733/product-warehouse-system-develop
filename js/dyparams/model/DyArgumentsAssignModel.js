/**
 * @Description:动态参数-为形参赋值的配置
 * @author nan
 * @date 2024/1/24
 */
Ext.define('CGP.dyparams.model.DyArgumentsAssignModel', {
    extend: 'Ext.data.Model',
    idProperty: '_id',
    fields: [
        {
            name: '_id',
            type: 'string',
            useNull: true,
        }, {
            name: 'clazz',
            type: 'string',
            defaultValue: 'com.qpp.cgp.domain.parameterized.ArgumentAssignConfig'
        },
        //在哪个配置上进行赋值配置
        {
            name: 'source',
            type: 'object',
        },
        //形参配置的name,用于查找关联
        {
            name: 'parameterizedName',
            type: 'string'
        },
        //何时执行赋值配置，默认是在产品配置的时候
        {
            name: 'eventType',
            type: 'string',
            defaultValue: 'ProductConfiguration'
        },
        //产品的上下文参数
        {
            name: 'arguments',
            type: 'array',
        }
    ],
    proxy: {
        type: 'uxrest',
        url: adminPath + 'api/argumentAssignConfigs',
        reader: {
            type: 'json',
            root: 'data',
        },
    },
});
