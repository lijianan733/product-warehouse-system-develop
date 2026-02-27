Ext.define('CGP.mmaterialprocess.technologycategory.model.Catalog', {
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
            name: 'clazz',
            type: 'string',
            defaultValue: ''
        },
        {
            name: 'parent',
            type: 'object',
            defaultValue: undefined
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
});
