Ext.define('CGP.mmaterialprocess.mbom.view.mbomsbomrelationship.model.SubRelationModel', {
    extend: 'Ext.data.Model',
    idProperty: '_id',
    fields: [
        {
            name: '_id',
            type: 'string',
            defaultValue: JSGetUUID()
        },
        {
            name: 'smtPath',
            type: 'string'
        },
        {
            name: 'mmtPath',
            type: 'array',
            convert: function (value) {
                if(Ext.isEmpty(value)){
                    return [];
                }else{
                    return value;
                }
            },
            serialize: function (value) {
                if(Ext.isEmpty(value)){
                    return [];
                }else{
                    return value;
                }
            }
        }, {
            name: 'fullMmtPath',
            type: 'array',
            convert: function (value) {
                if(Ext.isEmpty(value)){
                    return [];
                }else{
                    return value;
                }
            },
            serialize: function (value) {
                if(Ext.isEmpty(value)){
                    return [];
                }else{
                    return value;
                }
            }
        },
        {
            name: 'description',
            type: 'string'
        }, {
            name: 'clazz',
            type: 'string',
            defaultValue: 'com.qpp.qris.eds.domain.relationship.SMTAndMMTRelationship'
        },{
            name: 'actualMmtPaths',
            type: 'array',
            convert: function (value) {
                if(Ext.isEmpty(value)){
                    return [];
                }else{
                    return value;
                }
            },
            serialize: function (value) {
                if(Ext.isEmpty(value)){
                    return [];
                }else{
                    return value;
                }
            }
        },{
            name: 'impressionMaterials',
            type: 'array',
            convert: function (value) {
                if(Ext.isEmpty(value)){
                    return [];
                }else{
                    return value;
                }
            },
            serialize: function (value) {
                if(Ext.isEmpty(value)){
                    return [];
                }else{
                    return value;
                }
            }
        }
    ]
});
