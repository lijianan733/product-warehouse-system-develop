/**
 * Created by nan on 2019/3/27.
 */
Ext.define('CGP.mmaterialprocess.mbom.view.bomtree.model.CompleteBom', {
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
                var result = record.data._id.split('-').pop();
                return result;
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
        }, {
            name: 'displayName',
            type: 'string',
            convert: function (value, record) {
                var name = record.get('name');
                if (Ext.isEmpty(name)) {
                    return record.get('description');
                } else {
                    return name;
                }
            }
        },
        {
            name: 'state',
            type: 'string'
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
