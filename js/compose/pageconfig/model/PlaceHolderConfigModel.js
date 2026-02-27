/**
 * Created by nan on 2019/6/13.
 */
Ext.define('CGP.compose.pageconfig.model.PlaceHolderConfigModel', {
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
            defaultValue: 'com.qpp.page.domain.page.config.PlaceHolderConfig'
        },
        {
            name: 'fillStrategy',
            type: 'int'
        },
        {
            name: 'rotate',
            type: 'int'
        },
        {
            name: 'translationX',
            type: 'int'
        },
        {
            name: 'translationY',
            type: 'int'
        },
        {
            name: 'scale',
            type: 'int'
        },
        {
            name: 'selector',
            type: 'string'
        },
        {
            name: 'type',
            type: 'string'
        },
        {
            name: 'jsonFilters',
            type: 'array'
        },
        {
            name: 'srcAttribute',
            type: 'string'
        },
        {
            name: 'targetAttribute',
            type: 'string'
        }
    ]
})

