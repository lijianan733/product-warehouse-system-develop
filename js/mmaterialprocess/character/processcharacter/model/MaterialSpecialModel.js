/**
 * @Description:特殊的物料model，对checked进行特殊处理
 * @author nan
 * @date 2023/4/20
 */
Ext.define('CGP.mmaterialprocess.character.processcharacter.model.MaterialSpecialModel', {
    extend: 'Ext.data.Model',
    idProperty: '_id',
    fields: [
        {
            name: '_id',
            type: 'string'
        }, {
            name: 'id',
            type: 'string',
            convert: function location(v, record) {
                return record.data._id;
            }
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
        },
        {
            name: 'leaf',
            type: 'boolean',
            convert: function (v, record) {
                var result = {
                    true: false,
                    false: true
                };
                //return v;
                if (!Ext.isEmpty(v)) {
                    return v;
                }
                /*if(!Ext.isEmpty(record.get('hasChildren'))){
                    return result[record.get('hasChildren')];
                }*/
            }
        },
        {
            name: 'isLeaf',
            type: 'boolean',
            convert: function (v, record) {
                if (!Ext.isEmpty(record.data.leaf)) {
                    return record.data.leaf;
                }
            }
        },
        {
            name: 'category',
            type: 'string'
        }, {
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
        },
        {
            name: 'parent',
            type: 'object'
        }, {
            name: 'displayName',
            type: 'string',
            convert: function (value, record) {
                return record.raw.name + '(' + record.raw._id + ')'

            }
        },
        {
            name: 'checked',
            type: 'boolean',
            useNull: true,
            convert: function (value, record) {
                var clazz = record.get('clazz');
                if (clazz == 'com.qpp.qris.eds.domain.material.MMType') {
                    return null;
                } else {
                    return value;
                }
            }
        }
    ]
})