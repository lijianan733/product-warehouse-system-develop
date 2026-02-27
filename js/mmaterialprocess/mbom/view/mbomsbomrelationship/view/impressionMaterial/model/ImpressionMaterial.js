Ext.define('CGP.mmaterialprocess.mbom.view.mbomsbomrelationship.view.impressionMaterial.model.ImpressionMaterial', {
    extend: 'Ext.data.Model',
    fields: [
        {
            name: 'impressionType',
            type: 'string'
        }, {
            name: 'materialPath',
            type: 'object'
        }, {
            name: 'order',
            type: 'number'
        },
        {
            name: 'pmvtIds',
            type: 'array'
        },{
            name: 'pmvtCodes',
            type: 'array'
        }
    ]
});
