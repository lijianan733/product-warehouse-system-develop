Ext.define('CGP.mmaterialprocess.technology.view.techblock.model.TechBlockModel', {
    extend: 'Ext.data.Model',
    idProperty: '_id',
    fields: [
        {
            name: '_id',
            type: 'string'
        },
        {
            name: 'absoluteOrder',
            type: 'int'
        },
        {
            name: 'primaryTech',
            type: 'object'
        },
        {
            name: 'state',
            type: 'string'
        },
        {
            name: 'description',
            type: 'string'
        },
        {
            name: 'clazz',
            type: 'string'
        },{
            name: 'postTechs',
            type: 'array',
            convert: function (value) {
                if(Ext.isEmpty(value)){
                    return []
                }else{
                    return value;
                }
            }
        },{
            name: 'preTechs',
            type: 'array',
            convert: function (value) {
                if(Ext.isEmpty(value)){
                    return []
                }else{
                    return value;
                }
            }
        }
    ],
    proxy: {
        type: 'uxrest',
        url: mBomApiPath + 'api/eds/techblocks',
        reader: {
            type: 'json',
            root: 'data'
        }
    },
});
