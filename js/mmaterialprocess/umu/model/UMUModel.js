/**
 * Created by nan on 2019/3/27.
 */
Ext.define('CGP.mmaterialprocess.umu.model.UMUModel', {
    extend: 'Ext.data.Model',
    idProperty: '_id',
    fields: [
        {
            name: '_id',
            type: 'string'
        },
        {
            name: 'name',
            type: 'string'
        },
        {
            name: 'mmu',
            type: 'object'
        },
        {
            name: 'content',
            type: 'array'
        },
        {
            name: 'childItems',
            type: 'array'
        },
        {
            name: 'thumbnail',
            type: 'string'
        }, {
            name: 'itemInfos',
            type: 'array'
        }, {
            name: 'itemsCount',
            type: 'int'
        },
        {
            name: 'clazz',
            type: 'string',
            defaultValue: 'com.qpp.qris.prepss.domain.material.UMU'
        }
    ],
    proxy: {
        url: preApiPath + 'api/prepss/manager/umus',
        type: 'uxrest',
        reader: {
            type: 'json',
            root: 'data'
        }
    }
})
