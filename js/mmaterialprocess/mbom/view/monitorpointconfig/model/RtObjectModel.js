Ext.define('CGP.mmaterialprocess.mbom.view.monitorpointconfig.model.RtObjectModel', {
    extend: 'Ext.data.Model',
    fields: [
        {
            name: '_id',
            type: 'string'
        },
        {
            name: 'clazz',
            type: 'string'
        },
        {
            name: 'rtType',
            type: 'object'
        },
        {
            name: 'objectJSON',
            type: 'object'
        }
    ],
    proxy : {
        type : 'uxrest',
        url : mBomApiPath + 'api/rtObjects',
        reader:{
            type:'json',
            root:'data'
        }
    }
});
