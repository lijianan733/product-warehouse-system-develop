/**
 * Created by nan on 2019/3/27.
 */
Ext.define('CGP.mmaterialprocess.umuinstance.model.UMUInstanceModel', {
    extend: 'Ext.data.Model',
    idProperty: '_id',
    fields: [
        {
            name: '_id',
            type: 'string'
        },
        {
            name: 'umu',
            type: 'object'
        },
        {
            name: 'umus',
            type: 'array',
        },
        {
            name: 'umuDisplay',
            type: 'array',
        },
        {
            name: 'childItems',
            type: 'object'
        },
        {
            name: 'description',
            type: 'string'
        },
        {
            name: 'isComponent2',//该字段与componentColumn中的处理程序中的判断属性重复
            type: 'boolean',
            convert: function (value, record) {
                return record.raw.isComponent;
            }
        },
        {
            name: 'barCode',
            type: 'string'
        },
        {
            name: 'clazz',
            type: 'string',
            defaultValue: 'com.qpp.qris.prepss.domain.material.UMUInstance'
        }

    ],
    proxy: {
        url: preApiPath + 'api/prepss/manager/umuInstances',
        type: 'uxrest',
        reader: {
            type: 'json',
            root: 'data'
        }
    }
})
