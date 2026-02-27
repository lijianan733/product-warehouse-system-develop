Ext.define('CGP.mmaterialprocess.mbom.model.MMaterialModel', {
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
            name: 'code',
            type: 'string'
        },{
            name: 'unit',
            type: 'string'
        },{
            name: 'state',
            type: 'string'
        },{
            name: 'isVirtual',
            type: 'boolean'
        },{
            name: 'onlySizeVariable',
            type: 'boolean'
        },
        {
            name: 'parent',
            type: 'object'
        },{
            name: 'leaf',
            type: 'boolean'
        },{
            name: 'isLeaf',
            type: 'boolean',
            convert: function location(v, record){
                return record.data.leaf;
            }
        },{
            name: 'category',
            type: 'object'
        },{
            name: 'clazz',
            type: 'string'
        },{
            name: 'type',
            type: 'string',
            convert: function(value,record){
                var clazz = record.get('clazz');
                if(!Ext.isEmpty(clazz)){
                    if(clazz == 'com.qpp.qris.eds.domain.material.MMType'){
                        return 'MaterialType'
                    }else if(clazz == 'com.qpp.qris.eds.domain.material.MMU'){
                        return 'MaterialSpu'
                    }
                }else{
                    return value;
                }
            }
        },
        {
            name: 'displayType',
            type: 'string',
            convert: function(value,record){
                var clazz = record.get('clazz');
                if(clazz == 'com.qpp.qris.eds.domain.material.MMType'){
                    return 'MMT'
                }else if(clazz == 'com.qpp.qris.eds.domain.material.MMU'){
                    return 'MMU'
                }
            }
        }

    ]
});