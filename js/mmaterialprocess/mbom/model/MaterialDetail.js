Ext.define('CGP.mmaterialprocess.mbom.model.MaterialDetail', {
    extend: 'Ext.data.Model',
    idProperty: '_id',
    fields: [
        {
            name: '_id',
            type: 'string',
            convert: function location(v, record) {
                return record.raw.material._id;
            }
        }, {
            name: 'id',
            type: 'string',
            convert: function location(v, record) {
                return record.raw.material._id;
            }
        },
        {
            name: 'name',
            type: 'string',
            convert: function (v, record) {
                return record.raw.material.name;
            }
        },
        {
            name: 'code',
            type: 'string',
            convert: function (v, record) {
                return record.raw.material.code;
            }
        },
        {
            name: 'parentId',
            type: 'string',
            convert: function (v, record) {
                return record.raw.material.parentId;
            }
        }, {
            name: 'type',
            type: 'Object',
            convert: function (v, record) {
                return record.raw.material.type;
            }
        }, {
            name: 'leaf',
            type: 'boolean',
            convert: function location(v, record) {
                return record.raw.material.isLeaf;
            }
        }, {
            name: 'isLeaf',
            type: 'boolean',
            convert: function location(v, record) {
                return record.raw.material.isLeaf;
            }
        },
        {
            name: 'displayType',
            type: 'string',
            convert: function (value, record) {
                var clazz = record.raw.material.clazz;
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
        }

    ],
    proxy: {
        type: 'uxrest',
        url: mBomApiPath + 'api/eds/materialDTOs/',//代替旧的api/eds/materials
        reader: {
            type: 'json',
            root: 'data'
        }
    }
});
