Ext.define('CGP.mmaterialprocess.mbomsbomrelationship.model.BomRelationModel',{
    extend: 'Ext.data.Model',
    fields: [
        {name: '_id',type: 'string'},
        {
            name: 'clazz',
            type: 'string',
            defaultValue: ''
        },
        {
            name: 'smt',
            type: 'object'
        },
        {
            name: 'mmt',
            type: 'object'
        },{
            name: 'subRelations',
            type: 'array'
        },{
            name: 'contextVariables',
            type: 'array'
        },{
            name: 'condition',
            type: 'object'
        }
    ]
});