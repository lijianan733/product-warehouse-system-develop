Ext.define('CGP.mmaterialprocess.mbomrtattribute.model.RtType', {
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
            name: 'tags',
            type: 'string'
        },
        {
            name: 'parentId',
            type: 'string'
        },{
            name: 'leaf',
            type: 'boolean'
        },
        {
            name: 'attributesToRtTypes',
            type: 'array',
            serialize: function (value) {
                if(Ext.isEmpty(value)){
                    return [];
                }
                return value;
            }
        },{
            name: 'clazz',
            type: 'string',
            defaultValue: domainObj['RtType']
        }

    ]

});