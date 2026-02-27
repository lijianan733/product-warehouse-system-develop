Ext.define('CGP.mmaterialprocess.mbom.model.MaterialCategory', {
    extend: 'Ext.data.Model',
    idProperty : '_id',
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
            name: 'parentId',
            type: 'string'
        },{
            name: 'clazz',
            type: 'string',
            defaultValue: 'com.qpp.qris.eds.domain.category.Category'
        },{
            name: 'leaf',
            type: 'boolean'
        },{
            name: 'isLeaf',
            type: 'boolean',
            convert: function location(v, record){
                return record.data.leaf;
            }

        }

    ]
})