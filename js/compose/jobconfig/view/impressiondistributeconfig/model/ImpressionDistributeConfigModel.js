/**
 * Created by nan on 2020/6/23.
 */

Ext.define("CGP.compose.jobconfig.view.impressiondistributeconfig.model.ImpressionDistributeConfigModel", {
    extend: 'Ext.data.Model',
    idProperty: '_id',
    fields: [
        {
            name: '_id',
            type: 'string'
        }, {
            name: 'sheets',
            type: 'array'
        }, {
            name: 'impressionConfigId',
            type: 'string'
        }, {
            name: 'mergeType',
            type: 'string'
        }, {
            name: 'fileNameSuffix',
            type: 'string'
        }, {
            name: 'format',
            type: 'string'
        }, {
            name: 'directory',
            type: 'string'
        }, {
            name: 'clazz',
            type: 'string'
        }, {
            name: 'format',
            type: 'string'
        }, {
            name: 'distributeConfigs',
            type: 'array'
        }
    ],
    proxy: {
        type: 'uxrest',
        url: '',
        reader: {
            type: 'json',
            root: 'data'
        }
    }
});
