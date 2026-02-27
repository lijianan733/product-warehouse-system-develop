/**
 * Created by nan on 2020/3/12.
 */
Ext.define('CGP.mmaterialprocess.umuinstance.model.UCompleteBomItem', {
    extend: 'Ext.data.Model',
    idProperty: '_id',
    fields: [
        {
            name: '_id',
            type: 'string'
        },
        {
            name: 'material',
            type: 'object'
        },
        {
            name: 'quantityDesc',
            type: 'object'
        },
        {
            name: 'qty',
            type: 'number'
        },
        {
            name: 'isPrimary',
            type: 'boolean'
        },
        {
            name: 'clonedIndex',
            type: 'number'
        },
        {
            name: 'roundPointTypes',
            type: 'array'
        },
        {
            name: 'mbiId',
            type: 'string'
        },
        {
            name: 'clazz',
            type: 'string',
            defaultValue: 'com.qpp.qris.prepss.domain.material.UCompleteBomItem'
        },
    ]
})
