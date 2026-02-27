/**
 * Created by nan on 2019/5/5.
 */
Ext.define('CGP.mmaterialprocess.mbommapping.model.MaterialOnlyType', {
    extend: 'Ext.data.Model',
    idProperty: '_id',
    fields: [
        {
            name: '_id',
            type: 'string'
        }, {
            name: 'id',
            type: 'string'
        },
        {
            name: 'name',
            type: 'string'
        },
        {
            name: 'code',
            type: 'string'
        },
        {
            name: 'parentId',
            type: 'string'
        }, {
            name: 'leaf',
            type: 'boolean'
        }, {
            name: 'isLeaf',
            type: 'boolean',
            convert: function location(v, record) {
                return record.data.leaf;
            }
        }, {
            name: 'category',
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
                    if (clazz == 'com.qpp.cgp.domain.bom.MaterialType') {
                        return 'MaterialType'
                    } else if (clazz == 'com.qpp.cgp.domain.bom.MaterialSpu') {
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
                if (clazz == 'com.qpp.cgp.domain.bom.MaterialType') {
                    return 'SMT'
                } else if (clazz == 'com.qpp.cgp.domain.bom.MaterialSpu') {
                    return 'SMU'
                }
            }
        },
        {
            name: 'displayName',
            type: 'string',
            convert: function (value, record) {
                return record.raw.name + '(' + record.raw._id + ')'

            }
        }

    ]
});
