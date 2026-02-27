Ext.define('CGP.mmaterialprocess.mbom.view.mbomsbomrelationship.model.SellBomTreeModel', {
    extend: 'Ext.data.Model',
    idProperty : '_id',
    fields: [
        {
            name: '_id',
            type: 'string'
        },{
            name: 'id',
            type: 'string',
            convert: function location(v, record){
                var result = record.data._id.split('-').pop();
                return result;
            }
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
            type: 'string'
        },{
            name: 'clazz',
            type: 'string'
        },{
            name: 'type',
            type: 'string',
            convert: function(value,record){
                var clazz = record.get('clazz');
                if(!Ext.isEmpty(clazz)){
                    if(clazz == 'com.qpp.cgp.domain.bom.MaterialType'){
                        return 'MaterialType'
                    }else if(clazz == 'com.qpp.cgp.domain.bom.MaterialSpu'){
                        return 'MaterialSpu'
                    }
                }else{
                    return value;
                }
            }
        }

    ]
});