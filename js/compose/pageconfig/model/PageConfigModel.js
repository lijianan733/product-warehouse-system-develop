/**
 * Created by nan on 2019/6/12.
 */
Ext.define('CGP.compose.pageconfig.model.PageConfigModel', {
    extend: 'Ext.data.Model',
    idProperty: '_id',
    fields: [
        {
            name: 'clazz',
            type: 'string',
            defaultValue: 'com.qpp.page.page.config.UnifiedPageConfig'
        },
        {
            name: '_id',
            type: 'string'
        },
        {
            name: 'name',
            type: 'string'
        },
        {
            name: 'format',
            type: 'string'
        },
        {
            name: 'context',
            type: 'object'
        },
        {
            name: 'pagePCGenerateConfig',
            type: 'object'
        },
        {
            name: 'templateConfig',
            type: 'object'
        },
        {
            name: 'descriptionPageConfigs',
            type: 'array'
        },
        {
            name: 'hollowConfigs',
            type: 'array'
        },
        {
            name: 'runtimeVariable',
            type: 'object'
        },

    ],
    proxy: {
        type: 'uxrest',
        url: composingPath + 'api/pageConfigs',
        reader: {
            type: 'json',
            root: 'data'
        }
    }
})
