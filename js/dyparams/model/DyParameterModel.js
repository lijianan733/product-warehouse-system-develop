/**
 * @Description:动态参数-形参
 * @author nan
 * @date 2024/1/23
 */
Ext.define('CGP.dyparams.model.DyParameterModel', {
    extend: 'Ext.data.Model',
    idProperty: '_id',
    fields: [
        {
            name: '_id',
            type: 'string',
        },
        {
            name: 'clazz',
            type: 'com.qpp.cgp.domain.parameterized.ParameterizedConfig',
        },
        //配置的唯一标识
        {
            name: 'name',
            type: 'string',
        },
        //为哪个配置指定动态参数，结构为id引用
        {
            name: 'target',
            type: 'object',
        },
        //何时执行赋值配置，默认是在产品配置的时候
        {
            name: 'eventType',
            type: 'string',
            defaultValue: 'ProductConfiguration'
        },
        //形参列表
        {
            name: 'parameters',
            type: 'array'
        },
        //为指定字段进行动态赋值
        {
            name: 'elements',
            type: 'array'
        }
    ],
    proxy: {
        type: 'uxrest',
        url: adminPath + 'api/parameterizedConfigs',
        reader: {
            type: 'json',
            root: 'data',
        },
    },
});

