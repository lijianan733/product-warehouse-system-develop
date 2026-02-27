/**
 * @Description:后台的系统配置参数
 * @author nan
 * @date 2024/6/25
 */
Ext.define('CGP.tools.backendsystemconfig.model.ParameterModel', {
    extend: 'Ext.data.Model',
    idProperty: '_id',
    fields: [
        {
            name: '_id',
            type: 'number',
            useNull: true,
        },
        {
            name: 'key',
            type: 'string',
        }, {
            name: 'value',
            type: 'string',
        },
        //stage |production
        {
            name: 'applicationMode',
            type: 'string'
        },
        {
            name: 'clazz',
            defaultValue: "com.qpp.cgp.domain.common.config.CommonProperties",
            type: 'string'
        }
    ],
    proxy: {
        type: 'uxrest',
        url: adminPath + 'api/commonproperties',
        reader: {
            type: 'json',
            root: 'data'
        }
    },
});
