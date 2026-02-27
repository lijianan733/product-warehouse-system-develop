Ext.define('CGP.mmaterialprocess.mbom.viewreadonly.mbidecision.model.MMTypeTreeModel', {
    extend: 'Ext.data.Model',

    fields: [
        {
            name: '_id',
            type: 'string',
            useNull: true
        },
        {
            name: 'name',
            type: 'string'
        },
        {
            name: 'scope',
            type: 'object'
        },{
            name: 'optionalScopes',
            type: 'array'
        },{
            name: 'bomItemRange',
            type: 'object'
        },{
            name: 'sourceBomItemId',
            type: 'string'
        },{
            name: 'materialLoss',
            type: 'object'
        },{
            name: 'description',
            type: 'string'
        },
        {
            name: 'code',
            type: 'string'
        },
        {
            name: 'clazz',
            type: 'string'
        },{
            name: 'type',
            type: 'string',
            convert:function(value,record){
                var clazz = record.get('clazz');
                return clazz.split('.').pop();
            }
        },{
            name: 'replaceableMaterialRule',
            type: 'array'
        },{
            name: 'decision',
            type: 'object'
        },
        {
            name: 'constraints',
            type: 'array'
        },{
            name: 'range',
            type: 'object',
            defaultValue: undefined/*,
             serialize: function(value,record){
             var min = record.get('min');
             var max = record.get('max');
             if(!Ext.isEmpty(min)){
             return {
             clazz: 'com.qpp.qris.eds.domain.bomitem.UnassignedMBomItemItemRange',
             min: min,
             max: max
             }
             }else{
             return undefined;
             }
             }*/
        },{
            name: 'quantityDesc',
            type: 'object',
            defaultValue: undefined
        },{
            name: 'qty',
            type:'int'
        },{
            name: 'reason',
            type:'string'
        },{
            name: 'materialScope',
            type: 'object',
            defaultValue:undefined
        }
    ]
});
