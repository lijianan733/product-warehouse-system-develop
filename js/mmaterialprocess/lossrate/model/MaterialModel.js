/**
 * Created by nan on 2021/7/2
 */
Ext.define('CGP.mmaterialprocess.lossrate.model.MaterialModel', {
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
            name: 'code',
            type: 'string'
        }, {
            name: 'state',
            type: 'string'
        },
        {
            name: 'description',
            type: 'string'
        }, {
            name: 'isVirtual',
            type: 'boolean'
        },
        {
            name: 'type',
            type: 'object'
        },
        {
            name: 'parentId',
            type: 'string'
        }, {
            name: 'hasChildren',
            type: 'boolean'
        },  {
            name: 'unit',
            type: 'string'
        }, {
            name: 'clazz',
            type: 'string'
        }, {
            name: 'type',
            type: 'string',
            convert: function (value, record) {
                var clazz = record.get('clazz');
                if (!Ext.isEmpty(clazz)) {
                    if (clazz == 'com.qpp.qris.eds.domain.material.MMType') {
                        return 'MaterialType'
                    } else if (clazz == 'com.qpp.qris.eds.domain.material.MMU') {
                        return 'MaterialSpu'
                    }
                } else {
                    return value;
                }
            }
        },
        {
            name: 'displayType',
            type: 'string',
            convert: function (value, record) {
                var clazz = record.get('clazz');
                if (!Ext.isEmpty(clazz)) {
                    if (clazz == 'com.qpp.qris.eds.domain.material.MMType') {
                        return 'MaterialType'
                    } else if (clazz == 'com.qpp.qris.eds.domain.material.MMU') {
                        return 'MaterialSpu'
                    }
                } else {
                    return value;
                }
            }
        },
        {
            name: 'state',//标识物料状态的字段，Ineffective/effective
            type: 'string',
        }
    ],
    proxy: {
        url: mBomApiPath + 'api/eds/processlossdescription',
        type: 'uxrest',
        reader: {
            type: 'json',
            root: 'data'
        }
    }
})
