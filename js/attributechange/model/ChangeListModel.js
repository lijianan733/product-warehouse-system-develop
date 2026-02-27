/**
 * @author xiu
 * @date 2023/11/24
 */
Ext.define('CGP.attributechange.model.ChangeListModel', {
    extend: 'Ext.data.Model',
    idProperty: '_id',
    fields: [
        {
            name: '_id',
            type: 'int',
            useNull: true
        },
        {
            name: 'clazz',
            type: 'string',
            defaultValue: 'com.qpp.cgp.domain.product.attribute.modify.AttrsModifyOperation'
        },
        {
            name: 'product',
            type: 'object'
        },
        {
            name: 'versionedAttribute',
            type: 'object'
        },
        {
            name: 'description',
            type: 'string'
        },
        {
            name: 'attrsModifyOperation',
            type: 'object'
        },
        {
            name: 'status',
            type: 'string'
        },
        {
            name: 'multilingualKey',
            type: 'string'
        },
        {
            name: 'auditDate',
            type: 'number'
        },
        {
            name: 'auditor',
            type: 'string'
        },
        {
            name: 'createDate',
            type: 'number'
        },
        {
            name: 'creator',
            type: 'string'
        },
        {
            name: 'materialMappingConfigConflictCount',
            type: 'number'
        },
        {
            name: 'productMappingConfigConflictCount',
            type: 'number'
        },
    ],
    proxy: {
        type: 'uxrest',
        url: adminPath + 'api/attrsModifyOpertions?productId={productId}&versionedAttributeId={versionedAttributeId}',
        reader: {
            type: 'json',
            root: 'data'
        }
    }
})