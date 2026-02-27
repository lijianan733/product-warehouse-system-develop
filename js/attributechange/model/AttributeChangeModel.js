/**
 * @author xiu
 * @date 2023/11/24
 */
Ext.define('CGP.attributechange.model.AttributeChangeModel', {
    extend: 'Ext.data.Model',
    idProperty: '_id',
    fields: [
        {
            name: 'id',
            type: 'int',
            useNull: true
        },
        {
            name: 'clazz',
            type: 'string',
            defaultValue: 'com.qpp.cgp.domain.common.color.RgbColor'
        },
        {
            name: 'type',
            type: 'string'
        },
        {
            name: 'name',
            type: 'string'
        },
        {
            name: 'isBoolean',
            type: 'string',
        }
    ],
    proxy: {
        type: 'uxrest',
        url: adminPath + 'api/attrsModifyOpertions/{id}/attrOperations',
        reader: {
            type: 'json',
            root: 'data'
        }
    }
})