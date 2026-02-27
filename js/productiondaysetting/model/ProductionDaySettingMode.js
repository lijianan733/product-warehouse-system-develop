Ext.Loader.syncRequire([
    'CGP.productiondaysetting.controller.Controller'
])
var controller = Ext.create('CGP.productiondaysetting.controller.Controller');
Ext.define('CGP.productiondaysetting.model.ProductionDaySettingMode', {
    extend: 'Ext.data.Model',
    idProperty: '_id',
    fields: [
        {
            name: '_id',
            type: 'number'
        },
        {
            name: 'clazz',
            type: 'string',
            defaultValue: 'com.qpp.cgp.domain.product.day.ProductionDayConfig',
        },
        {
            name: 'description',
            type: 'string'
        },
        {
            name: 'product',
            type: 'object'
        },
        {
            name: 'condition',
            type: 'object'
        },
        {
            name: 'conditionDto',
            type: 'object'
        },
        {
            name: 'setting',
            type: 'object'
        },
        {
            name: 'settingType',
            type: 'object',
            convert: function (value, record) {
                var settingType;
                var setting = record.get('setting');
                var tableClazz = setting?.clazz;
                var isSingleTable = controller.isSingleTable(tableClazz);
                if (isSingleTable) {
                    settingType = 'singleTable';
                } else {
                    settingType = 'additionTable';
                }
                return settingType;
            }
        },
    ],
    proxy: {
        type: 'attribute_version_rest',
        url: adminPath + 'api/productiondayconfigs',
        reader: {
            type: 'json',
            root: 'data'
        }
    }
})