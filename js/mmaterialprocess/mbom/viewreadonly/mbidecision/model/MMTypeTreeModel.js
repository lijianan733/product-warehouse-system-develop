/**
 * Created by nan on 2019/3/21.
 */
Ext.define('CGP.mmaterialprocess.mbom.viewreadonly.mbidecision.model.MMTypeTreeModel', {
    extend: 'Ext.data.Model',
    idProperty: '_id',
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
            type: 'string'
        },
        {
            name: 'text',
            type: 'string'
        },
        {
            name: 'onlySizeVariable',
            type: 'boolean'
        }, {
            name: 'bomItemDecisions',
            type: 'array'
        }, {
            name: 'condition',
            type: 'object'
        }, {
            name: 'description',
            type: 'string'
        }, {
            name: 'reason',
            type: 'object'
        }, {
            name: 'scopes',
            type: 'array'
        }, {
            name: 'decisions',
            type: 'array'
        }, {
            name: 'scope',
            type: 'object'
        }, {
            name: 'optionalScopes',
            type: 'array'
        }, {
            name: 'bomItemRange',
            type: 'object'
        }, {
            name: 'sourceBomItemId',
            type: 'string'
        }, {
            name: 'materialLoss',
            type: 'object'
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
            type: 'array'
        }, {
            name: 'decision',
            type: 'object'
        },
        {
            name: 'constraints',
            type: 'array'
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
            type: 'int'
        }, {
            name: 'materialScope',
            type: 'object'
        }, {
            name: 'material',
            type: 'object'
        }, {
            name: 'isPrimary',
            type: 'boolean',
            defaultValue: false
        }
    ]
})
