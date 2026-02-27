/**
 * Created by nan on 2019/3/27.
 */
Ext.define('CGP.mmaterialprocess.mbommapping.model.CompleteBom', {
    extend: 'Ext.data.Model',
    idProperty: '_id',
    fields: [
        {
            name: '_id',
            type: 'string'
        },
        {
            name: 'id',
            type: 'string',
            convert: function (value, record) {
                return record.get('_id').split('-').pop();
            }
        },
        {
            name: 'clazz',
            type: 'string'
        },
        {
            name: 'reason',
            type: 'object'
        },
        {
            name: 'condition',
            type: 'object'
        }, {
            name: 'description',
            type: 'string'
        }, {
            name: 'name',
            type: 'string'
        },
        {
            name: 'display',
            type: 'string',
            convert: function (value, record) {
                return record.get('name') + '(' + record.getId('_id') + ')';

            }
        },
        {
            name: 'displayName',
            type: 'string',
            convert: function (value, record) {
                //有些节点仅有description字段
                var name = record.get('name');
                if (Ext.isEmpty(name)) {
                    return record.get('description');
                } else {
                    return name;
                }
            }
        }
    ],
    proxy: {
        url: mBomApiPath + 'api/eds/mbiDecisions',
        type: 'uxrest',
        reader: {
            type: 'json',
            root: 'data'
        }
    }
})
