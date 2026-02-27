Ext.define('CGP.mmaterialprocess.mbom.model.BomItem', {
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
            type: 'object',
            defaultValue: undefined
        }, {
            name: 'optionalScopes',
            type: 'array',
            defaultValue: undefined
        }, {
            name: 'bomItemRange',
            type: 'object',
            defaultValue: undefined
        }, {
            name: 'sourceBomItemId',
            type: 'string'
        }, {
            name: 'material',
            type: 'object',
            defaultValue: undefined
        }, {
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
        }, {
            name: 'type',
            type: 'string',
            convert: function (value, record) {
                var clazz = record.get('clazz');
                return clazz.split('.').pop();
            }
        }, {
            name: 'replaceableMaterialRule',
            type: 'array',
            defaultValue: undefined

        }, {
            name: 'decision',
            type: 'object',
            defaultValue: undefined
        },
        {
            name: 'constraints',
            type: 'array',
            defaultValue: undefined
        }, {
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
        }, {
            name: 'quantityDesc',
            type: 'object',
            defaultValue: undefined
        }, {
            name: 'qty',
            type: 'float'
        }, {
            name: 'materialScope',
            type: 'object',
            defaultValue: undefined
        }, {
            name: 'reason',
            type: 'object',
            defaultValue: undefined
        }, {
            name: 'isPrimary',
            type: 'boolean',
            defaultValue: false
        },{
            name: 'roundPointTypes',
            type: 'array',
            convert: function(value){
                if(Ext.isEmpty(value)){
                    return [];
                }else{
                    return value;
                }
            },
            serialize: function (value) {
                if(Ext.isEmpty(value)){
                    return [];
                }
                return value;
            }
        }
    ]
});
