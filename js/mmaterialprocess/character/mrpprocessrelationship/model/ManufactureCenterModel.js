Ext.define('CGP.mmaterialprocess.character.mrpprocessrelationship.model.ManufactureCenterModel', {
    extend: 'Ext.data.Model',
    idProperty: '_id',
    fields: [
        {
            name: '_id',
            type: 'number',
            useNull: true
        },
        {
            name: 'clazz',
            type: 'string',
            defaultValue: 'com.qpp.mccs.domain.cost.ProcessCostConfig'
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
            name: 'bomType',
            type: 'string'
        },
        {
            name: 'location',
            type: 'string'
        },
    ],
    proxy: {
        type: 'uxrest',
        url: mccsPath + 'api/manufactureCenter',
        reader: {
            type: 'json',
            root: 'data'
        }
    }

});
